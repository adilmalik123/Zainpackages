import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { company } from '@/data/siteContent';

const DATA_DIR = path.join(process.cwd(), '.data');
const DATA_FILE = path.join(DATA_DIR, 'submissions.json');

const emptyStore = {
  orders: [],
  inquiries: [],
  consultations: [],
};

const readStore = async () => {
  try {
    const content = await readFile(DATA_FILE, 'utf8');
    return { ...emptyStore, ...JSON.parse(content) };
  } catch (error) {
    return { ...emptyStore };
  }
};

const writeStore = async (store) => {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(DATA_FILE, JSON.stringify(store, null, 2), 'utf8');
};

export const createSubmission = async (type, payload) => {
  const store = await readStore();
  const record = {
    id: randomUUID(),
    created: new Date().toISOString(),
    recipientEmail: company.email,
    ...payload,
  };

  if (type === 'order') {
    record.orderStatus = 'pending';
    store.orders.unshift(record);
  } else if (type === 'inquiry') {
    store.inquiries.unshift(record);
  } else if (type === 'consultation') {
    store.consultations.unshift(record);
  } else {
    throw new Error('Unsupported submission type');
  }

  await writeStore(store);
  return record;
};

export const getOrderById = async (id) => {
  const store = await readStore();
  return store.orders.find((order) => order.id === id) || null;
};

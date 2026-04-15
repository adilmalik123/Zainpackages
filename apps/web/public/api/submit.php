<?php
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid request body']);
    exit;
}

$type = $data['type'] ?? '';
$payload = $data['payload'] ?? [];

if (!is_array($payload) || $type === '') {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Missing form data']);
    exit;
}

$recipient = 'info@zainpackages.com';
$siteName = 'Zain Packages';

function clean_value($value) {
    if (is_array($value)) {
        return implode(', ', array_map('clean_value', $value));
    }

    return trim((string) $value);
}

function make_lines($payload, $labels) {
    $lines = [];

    foreach ($labels as $key => $label) {
        if (!array_key_exists($key, $payload)) {
            continue;
        }

        $value = clean_value($payload[$key]);
        if ($value === '') {
            continue;
        }

        $lines[] = $label . ': ' . $value;
    }

    return implode("\n", $lines);
}

switch ($type) {
    case 'consultation':
        $subject = 'New Design Consultation Request - ' . $siteName;
        $body = make_lines($payload, [
            'name' => 'Name',
            'email' => 'Email',
            'phone' => 'Phone',
            'preferredContactMethod' => 'Preferred Contact Method',
            'projectDescription' => 'Project Description',
        ]);
        $replyTo = clean_value($payload['email'] ?? '');
        break;

    case 'inquiry':
        $subject = 'New Quote Request - ' . $siteName;
        $body = make_lines($payload, [
            'companyName' => 'Company Name',
            'contactName' => 'Contact Name',
            'email' => 'Email',
            'phone' => 'Phone',
            'estimatedQuantity' => 'Estimated Quantity',
            'budget' => 'Budget',
            'orderDetails' => 'Project Details',
        ]);
        $replyTo = clean_value($payload['email'] ?? '');
        break;

    case 'order':
        $subject = 'New Tissue Box Order Request - ' . $siteName;
        $body = make_lines($payload, [
            'customerName' => 'Customer Name',
            'customerEmail' => 'Customer Email',
            'customerPhone' => 'Customer Phone',
            'deliveryAddress' => 'Delivery Address',
            'productType' => 'Product Type',
            'quantity' => 'Quantity',
            'totalPrice' => 'Estimated Total Price',
            'customizationDetails' => 'Customization Details',
            'notes' => 'Notes',
        ]);
        $replyTo = clean_value($payload['customerEmail'] ?? '');
        break;

    default:
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Unsupported form type']);
        exit;
}

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: ' . $siteName . ' <' . $recipient . '>',
];

if ($replyTo !== '') {
    $headers[] = 'Reply-To: ' . $replyTo;
}

$sent = mail($recipient, $subject, $body, implode("\r\n", $headers));

if (!$sent) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Mail delivery failed. Please verify Hostinger email and PHP mail configuration.',
    ]);
    exit;
}

echo json_encode([
    'success' => true,
    'message' => 'Form submitted successfully',
]);

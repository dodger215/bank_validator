# Bank Validator

A powerful and state-of-the-art bank validation service using the Paystack API. Supports both RESTful endpoints and real-time WebSockets.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables in `.env`:
   ```env
   SECRET_KEY=your_paystack_secret_key
   PORT=3000
   ```

3. Run in development mode:
   ```bash
   npm run dev
   ```

## REST API Documentation

Base URL: `http://localhost:3000/api`

### 1. Get All Banks
Returns a list of all banks in Ghana.

- **URL**: `/banks`
- **Method**: `GET`
- **Response**: `200 OK` with JSON array of banks.

### 2. Get Bank by Identifier
Returns details of a specific bank using its slug or code.

- **URL**: `/banks/:identifier`
- **Method**: `GET`
- **Response**: `200 OK` with bank details object.

### 3. Validate Account Number
Validates an account number against a specific bank.

- **URL**: `/bank/validate`
- **Method**: `GET`
- **Query Parameters**:
  - `account_number`: (string) The bank account number to validate.
  - `bank_identifier`: (string) The bank's slug or code.
- **Response**: `200 OK` with validation result.

---

## WebSocket Documentation

WebSocket Link: `http://localhost:3000`

The service uses `socket.io` for real-time communication.

### Connection
Connect to the server using a Socket.io client:
```javascript
import { io } from "socket.io-client";
const socket = io("http://localhost:3000");
```

### Events

#### 1. `get_banks` (Emit)
Request the list of all banks.
- **Payload**: None
- **Response Event**: `banks_list` returns the list of banks.

#### 2. `get_bank` (Emit)
Request details for a specific bank.
- **Payload**: `string` (identifier: slug or code)
- **Response Event**: `bank_details` returns the bank object.

#### 3. `validate_account` (Emit)
Validate a bank account.
- **Payload**:
  ```json
  {
    "account_number": "0000000000",
    "bank_identifier": "bank-slug"
  }
  ```
- **Response Event**: `validation_result` returns the validation data.

#### 4. `error` (Listen)
Listen for errors during processing.
- **Payload**: `{ message: string }`

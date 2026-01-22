# Uzence – Resumable File Uploader

This project implements a chunked, resumable, and accessible file uploader built using React 18, TypeScript (strict mode), Tailwind CSS, and Storybook.

## Features

- Chunked file upload (1MB chunks)
- SHA-256 checksum validation for data integrity
- Resume upload after refresh or failure
- Deterministic mock server for failure simulation
- Keyboard and screen-reader accessible UI
- Fully documented via Storybook with failure states

## Live Storybook

https://6970e030ee5f9b5211dcefb3-svizybkuru.chromatic.com/

## Tech Stack

- React 18
- TypeScript (strict)
- Vite
- Tailwind CSS
- Storybook + Chromatic
- Testing Library + Vitest

## How it works

Files are split into chunks on the client. Each chunk is hashed using SHA-256 before upload. Progress is persisted in localStorage so uploads can resume without corruption.

A mock backend is used to simulate server failures and chunk validation.

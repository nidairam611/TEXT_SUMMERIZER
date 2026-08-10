# Text Summarizer

A desktop-based text summarization application built using Electron.js and Node.js. The application allows users to upload documents in TXT, PDF, and DOCX formats, extract their content, and generate concise summaries based on the selected summary level.

## Features

* Supports TXT, PDF, and DOCX files
* Extracts text from uploaded documents
* Generates summaries based on selected summary length
* Three summary levels: Low, Medium, and High
* Desktop application built with Electron.js
* Local document processing
* Save generated summaries as TXT files
* Simple and user-friendly interface

## Technologies Used

| Technology          | Purpose                         |
| ------------------- | ------------------------------- |
| Electron.js         | Desktop application framework   |
| Node.js             | Backend runtime                 |
| JavaScript          | Application logic               |
| HTML5               | User interface                  |
| CSS3                | Application styling             |
| Mammoth.js          | DOCX text extraction            |
| pdf-parse           | PDF text extraction             |
| Node.js File System | File handling                   |
| Electron IPC        | Communication between processes |

## Supported File Formats

| File Format | Supported |
| ----------- | --------- |
| TXT         | Yes       |
| PDF         | Yes       |
| DOCX        | Yes       |

## How It Works

```text
User selects a document
        |
        v
Application identifies the file type
        |
        v
Text is extracted from the document
        |
        v
User selects summary level
        |
        v
Summarization algorithm processes the text
        |
        v
Summary is generated
        |
        v
User can view and save the summary
```

## Summary Levels

### Low

Generates a longer summary containing more information from the original document.

### Medium

Generates a balanced summary with moderate detail.

### High

Generates a shorter summary containing the most relevant portion of the extracted content.

## Project Structure

```text
TEXT_SUMMERIZER/
|
├── assets/
│   └── logo.jpg
│
├── .vscode/
│
├── index.html
├── style.css
├── script.js
├── main.js
├── preload.js
├── summarize.js
│
├── package.json
├── package-lock.json
└── .gitignore
```

## File Description

### main.js

Handles the Electron main process, creates the application window, manages IPC communication, and handles saving generated summaries.

### preload.js

Provides a secure bridge between the Electron renderer process and the main process.

### summarize.js

Contains the document processing and summarization logic. It handles text extraction from TXT, PDF, and DOCX files and generates the summary.

### index.html

Contains the main user interface of the application.

### script.js

Handles user interactions and communication between the frontend and Electron processes.

### style.css

Contains the styling and layout of the application.

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Vinayakgouda652005/TEXT_SUMMERIZER.git
```

### 2. Navigate to the Project Directory

```bash
cd TEXT_SUMMERIZER
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Application

```bash
npm start
```

## Build the Application

The project can be packaged as a Windows desktop application using Electron Packager.

```bash
npm run package
```

The packaged application will be generated in the `dist` directory.

## Use Cases

* Summarizing study materials
* Summarizing academic documents
* Reviewing long reports
* Extracting important information from documents
* Quickly understanding lengthy text
* Processing internal business documents

## Future Improvements

* Implement transformer-based summarization
* Add AI-powered abstractive summarization
* Add keyword extraction
* Add key sentence extraction
* Add PDF and DOCX export
* Add copy-to-clipboard functionality
* Add multi-language summarization
* Add document statistics such as word count and reading time
* Improve summarization accuracy

## Author

**Vinayak Manjunath Gouda**

B.Tech Computer Science and Engineering
Presidency University, Bengaluru

## License

This project is licensed under the MIT License.

## Repository

[TEXT_SUMMERIZER](https://github.com/Vinayakgouda652005/TEXT_SUMMERIZER)

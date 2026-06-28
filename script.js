const { ipcRenderer } = require('electron');

document.getElementById('summarizeBtn').addEventListener('click', async () => {
  const fileInput = document.getElementById('fileInput');
  const mood = document.getElementById('summaryLevel').value;

  if (!fileInput.files[0]) return alert('Please select a file.');

  document.getElementById('result').innerText = 'Summarizing... Please wait...';

  const filePath = fileInput.files[0].path;
  const { summary, error } = await ipcRenderer.invoke('summarize-file', {
    filePath,
    level: mood
  });

  if (error) {
    document.getElementById('result').innerText = `❌ Error: ${error}`;
  } else {
    document.getElementById('result').innerText = summary;
  }
});

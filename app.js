// DiffView — Text Diff Comparison (LCS-based)
function compare() {
    const original = document.getElementById('original').value.split('\n');
    const modified = document.getElementById('modified').value.split('\n');
    const diff = computeDiff(original, modified);

    let added = 0, removed = 0, unchanged = 0;
    let html = '<div class="diff-header">Diff Output</div>';
    let lineNum = 0;

    diff.forEach(d => {
        lineNum++;
        if (d.type === 'add') {
            added++;
            html += `<div class="diff-line diff-add"><span class="line-num">+${lineNum}</span><span class="line-content">+ ${esc(d.value)}</span></div>`;
        } else if (d.type === 'del') {
            removed++;
            html += `<div class="diff-line diff-del"><span class="line-num">-${lineNum}</span><span class="line-content">- ${esc(d.value)}</span></div>`;
        } else {
            unchanged++;
            html += `<div class="diff-line"><span class="line-num">${lineNum}</span><span class="line-content">&nbsp; ${esc(d.value)}</span></div>`;
        }
    });

    document.getElementById('diff-output').innerHTML = html;
    document.getElementById('stats').textContent = `+${added} added · -${removed} removed · ${unchanged} unchanged`;
}

function computeDiff(a, b) {
    const m = a.length, n = b.length;
    // LCS table
    const dp = Array.from({length: m + 1}, () => new Array(n + 1).fill(0));
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
        dp[i][j] = a[i-1] === b[j-1] ? dp[i-1][j-1] + 1 : Math.max(dp[i-1][j], dp[i][j-1]);
    }
    // Backtrack
    const result = [];
    let i = m, j = n;
    while (i > 0 || j > 0) {
        if (i > 0 && j > 0 && a[i-1] === b[j-1]) { result.unshift({type: 'eq', value: a[i-1]}); i--; j--; }
        else if (j > 0 && (i === 0 || dp[i][j-1] >= dp[i-1][j])) { result.unshift({type: 'add', value: b[j-1]}); j--; }
        else { result.unshift({type: 'del', value: a[i-1]}); i--; }
    }
    return result;
}

function swapText() {
    const o = document.getElementById('original').value;
    const m = document.getElementById('modified').value;
    document.getElementById('original').value = m;
    document.getElementById('modified').value = o;
    compare();
}

function clearAll() { document.getElementById('original').value = ''; document.getElementById('modified').value = ''; document.getElementById('diff-output').innerHTML = ''; document.getElementById('stats').textContent = ''; }

function esc(t) { const d = document.createElement('div'); d.textContent = t; return d.innerHTML; }
document.addEventListener('DOMContentLoaded', compare);

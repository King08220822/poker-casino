const express = require('express');
const path = require('path');
const { makeDecision } = require('./aiLogic'); // 引入你的 AI 檔案

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json()); // 讓伺服器讀得懂 JSON
app.use(express.static('public')); // 【關鍵】這行讓伺服器可以顯示網頁檔案

// API: 接收前端請求並回傳 AI 決策
app.post('/api/ask-ai', (req, res) => {
    try {
        const { strength, hasOpponentBet } = req.body;
        
        // 呼叫你的 AI 函式
        const decision = makeDecision(Number(strength), Boolean(hasOpponentBet));
        
        // 回傳結果
        res.json({ action: decision });
    } catch (error) {
        res.status(500).json({ error: 'AI 思考短路了' });
    }
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
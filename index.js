// 企微消息转发中转站
export default async function handler(req, res) {
    // 如果是企微发来的验证请求（带challenge），直接放行
    if (req.method === 'GET') {
        return res.status(200).send('ok');
    }

    const body = req.body;

    // ！！！【最重要的一步】！！！
    // 把下面这行引号里的内容，替换成你【腾讯云函数】的“内部调用链接”
    // （在腾讯云函数页面点“测试”运行一次后，下面日志里有个 Invoke 链接，把它复制过来）
    const tencentUrl = "https://你的腾讯云函数内部调用链接粘贴在这里"; 

    try {
        // 把企微的消息原封不动扔给腾讯云
        const response = await fetch(tencentUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        const data = await response.text();
        
        // 把腾讯云的回复原封不动还给企微
        res.status(200).send(data);
    } catch (error) {
        console.error("转发失败:", error);
        // 出错了也要给企微回个200，不然企微会一直重试
        res.status(200).json({ code: 0, msg: "success" });
    }
}

import express from "express";
import cors from "cors";

const app = express();

// 允许跨域请求
app.use(cors());
// 解析 JSON 请求体
app.use(express.json());
// 健康检查路由
app.get(
  "/health",
  (_req, res) => {
    res.json({
      success: true,
      message: "ok"
    });
  }
);

export default app;
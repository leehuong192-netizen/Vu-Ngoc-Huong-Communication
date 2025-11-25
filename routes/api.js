import express from "express";

// Import các hàm xử lý CRUD cho NHANVIEN
import { 
    getnhanvien, 
    getNhanVienByMa,
    createNhanVien, 
    updateNhanVien, 
    deleteNhanVien
} from "../controllers/nhanvienController.js"; 

// Import các hàm xử lý CRUD cho NHASACH 
import { 
    getnhasach, 
    getnhasachByMa, // Lấy theo mã sách (maS)
    createnhasach, 
    updatenhasach, 
    deletenhasach
} from "../controllers/nhasachcontroller.js"; 

const router = express.Router();

// Route cơ bản cho API
router.get("/", (req, res) => {
    res.json({ message: "Welcome to API route" });
});

// ----------------------- NHANVIEN Routes ---------------------------
// Route: GET /api/nhanvien (Lấy tất cả)
router.get("/nhanvien", getnhanvien); 
// Route: GET /api/nhanvien/:maNV (Lấy theo mã)
router.get("/nhanvien/:maNV", getNhanVienByMa); 
// Route: POST /api/nhanvien (Thêm mới)
router.post("/nhanvien", createNhanVien); 
// Route: PUT /api/nhanvien/:maNV (Cập nhật)
router.put("/nhanvien/:maNV", updateNhanVien); 
// Route: DELETE /api/nhanvien/:maNV (Xóa)
router.delete("/nhanvien/:maNV", deleteNhanVien); 

// ----------------------- NHASACH Routes ---------------------------
// Route: GET /api/nhasach (Lấy tất cả)
router.get("/nhasach", getnhasach); 
// Route: GET /api/nhasach/:maS (Lấy theo mã)
router.get("/nhasach/:maS", getnhasachByMa); // Dùng tham số :maS như trong yêu cầu
// Route: POST /api/nhasach (Thêm mới)
router.post("/nhasach", createnhasach); 
// Route: PUT /api/nhasach/:maS (Cập nhật)
router.put("/nhasach/:maS", updatenhasach); // Nên dùng :maS cho nhất quán
// Route: DELETE /api/nhasach/:maS (Xóa)
router.delete("/nhasach/:maS", deletenhasach); // Nên dùng :maS cho nhất quán

export default router;
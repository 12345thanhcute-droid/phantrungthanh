import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

export default function BannerEdit() {
  const { id } = useParams();
  const nav = useNavigate();

  const [banner, setBanner] = useState<any>({
    title: "",
    link: "",
    active: true,
  });
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // 🔹 Lấy dữ liệu banner khi mở trang
  useEffect(() => {
    const fetchBanner = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/banners/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        if (!res.ok) {
          throw new Error("Không thể tải thông tin banner!");
        }

        const data = await res.json();
        setBanner(data);
        if (data.imageUrl) {
          setPreview(`http://localhost:8080${data.imageUrl}`);
        }
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBanner();
  }, [id]);

  // 🔹 Xử lý chọn ảnh mới
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // 🔹 Gửi cập nhật lên server
  const update = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", banner.title);
    formData.append("link", banner.link || "");
    formData.append("active", banner.active.toString());
    if (image) formData.append("image", image);

    try {
      const res = await fetch(`${API_BASE_URL}/banners/${id}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || "Không thể cập nhật banner!");
      }

      alert("✅ Cập nhật banner thành công!");
      nav("/admin/banners");
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (loading) return <p>⏳ Đang tải dữ liệu banner...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="max-w-2xl mx-auto bg-slate-900 p-6 rounded-xl shadow-lg text-white">
      <h1 className="text-3xl font-bold mb-6 text-center">✏️ Sửa Banner</h1>

      <form onSubmit={update} className="space-y-4">
        <div>
          <label className="block mb-1">Tiêu đề</label>
          <input
            className="input w-full"
            value={banner.title || ""}
            onChange={(e) => setBanner({ ...banner, title: e.target.value })}
            required
          />
        </div>

        <div>
          <label className="block mb-1">Liên kết (URL)</label>
          <input
            className="input w-full"
            value={banner.link || ""}
            onChange={(e) => setBanner({ ...banner, link: e.target.value })}
          />
        </div>

        <div>
          <label className="block mb-1">Trạng thái</label>
          <select
            className="input w-full"
            value={banner.active ? "true" : "false"}
            onChange={(e) =>
              setBanner({ ...banner, active: e.target.value === "true" })
            }
          >
            <option value="true">✅ Hiển thị</option>
            <option value="false">🚫 Ẩn</option>
          </select>
        </div>

        <div>
          <label className="block mb-1">Ảnh Banner</label>
          <div className="flex gap-4 items-center">
            <div className="w-28 h-28 bg-slate-800 border border-slate-700 rounded-md overflow-hidden">
              <img
                src={preview || "/no-image.png"}
                className="object-cover w-full h-full"
              />
            </div>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="input flex-1"
            />
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-primary w-full hover:scale-105 transition-transform duration-150"
        >
          💾 Lưu thay đổi
        </button>
      </form>
    </div>
  );
}

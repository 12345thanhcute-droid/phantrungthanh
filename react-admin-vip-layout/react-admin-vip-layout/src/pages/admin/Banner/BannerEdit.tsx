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

  useEffect(() => {
    const fetchBanner = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/banners/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        if (!res.ok) throw new Error("Không thể tải thông tin banner!");

        const data = await res.json();
        setBanner(data);
        if (data.imageUrl) setPreview(`http://localhost:8080${data.imageUrl}`);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBanner();
  }, [id]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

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

  if (loading)
    return <p className="text-gray-400 text-center mt-6">⏳ Đang tải dữ liệu banner...</p>;
  if (error) return <p className="text-red-500 text-center mt-6">{error}</p>;

  return (
    <div className="max-w-3xl mx-auto bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-8 rounded-3xl shadow-2xl text-white mt-10">
      <h1 className="text-4xl font-extrabold mb-6 text-center text-pink-400">
        ✏️ Sửa Banner Tường Luxury
      </h1>

      <form onSubmit={update} className="space-y-6">
        <div>
          <label className="block mb-1 font-semibold">Tiêu đề</label>
          <input
            className="input w-full"
            value={banner.title || ""}
            onChange={(e) => setBanner({ ...banner, title: e.target.value })}
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Liên kết (URL)</label>
          <input
            className="input w-full"
            value={banner.link || ""}
            onChange={(e) => setBanner({ ...banner, link: e.target.value })}
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Trạng thái</label>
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
          <label className="block mb-1 font-semibold">Ảnh Banner</label>
          <div className="flex gap-6 items-center">
            <div className="w-36 h-36 bg-gray-800 border-2 border-pink-400 rounded-2xl overflow-hidden shadow-lg">
              <img
                src={preview || "/no-image.png"}
                className="object-cover w-full h-full transition-transform hover:scale-105"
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
          className="w-full py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-yellow-400 text-black font-bold hover:opacity-90 transition-transform duration-150 hover:scale-105"
        >
          💾 Lưu thay đổi
        </button>
      </form>
    </div>
  );
}

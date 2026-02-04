import { useState, useEffect } from "react";

interface Props {
  n: number;
  setN: (n: number) => void;
  onConfirm?: () => void;
}

export const NInput: React.FC<Props> = ({ n, setN, onConfirm }) => {
  // 🔹 State محلي لحفظ القيمة التي يكتبها المستخدم حالياً
  const [localN, setLocalN] = useState<number>(n);

  // لضمان تحديث الخانة إذا تغيرت N من خارج المكون (مثل localStorage)
  useEffect(() => {
    setLocalN(n);
  }, [n]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    if (value === "") {
      setLocalN(0);
      return;
    }

    const num = parseInt(value, 10);
    if (isNaN(num)) return;

    // نسمح للمستخدم بكتابة أي رقم، لكن لا نحدث الحالة العامة هنا
    setLocalN(num);
  };

  const handleConfirm = () => {
    // التحقق من القيمة قبل إرسالها للمشروع
    if (localN < 2 || localN > 9) {
      alert("يرجى إدخال عدد حالات بين 2 و 9");
      return;
    }
    
    // 🔹 تحديث الحالة العامة فقط عند الضغط على التأكيد
    setN(localN);
    if (onConfirm) onConfirm();
  };

  return (
    <div className="bg-purple-800 w-full h-20 flex justify-center items-center gap-4 px-4 ">
      <label className="text-white">
        عدد الحالات (بحد أقصى 9):
      </label>

      <input
        className="bg-gray-300 px-2 py-1 rounded text-black w-20 text-center"
        type="number"
        value={localN === 0 ? "" : localN}
        onChange={handleChange}
        onKeyDown={(e) => {
          if (["e", "E", "+", "-"].includes(e.key)) e.preventDefault();
        }}
      />
      
      <button
        onClick={handleConfirm}
        className="bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded transition-colors"
      >
        تأكيد
      </button>
    </div>
  );
};
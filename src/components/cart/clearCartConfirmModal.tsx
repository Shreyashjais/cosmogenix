"use client";

import { Modal } from "antd";

interface Props {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ClearCartConfirmModal({
  open,
  onConfirm,
  onCancel,
}: Props) {
  return (
    <Modal open={open} onCancel={onCancel} footer={null} centered>
      <div className=" space-y-5 px-2">
        <h2 className="text-xl font-header font-bold text-[#2D2D2D]">
          Clear cart
        </h2>

        <p className="text-sm text-gray-500">
          This will remove all items from your cart. Are you sure?
        </p>

        <div className="flex justify-end gap-3 pt-4">
          <button
            onClick={onCancel}
            className="px-5 py-1.5 rounded-lg cursor-pointer transition-all duration-200 active:scale-95 border border-[#E8DED6] text-sm font-medium text-gray-600 hover:bg-[#F6F4F1]"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-5 py-1.5 rounded-lg cursor-pointer transition-all duration-200 active:scale-95 text-sm font-medium text-white bg-brand hover:opacity-90 "
          >
            Clear Cart
          </button>
        </div>
      </div>
    </Modal>
  );
}

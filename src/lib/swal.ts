import Swal from "sweetalert2";

interface ConfirmOptions {
  title: string;
  text: string;
  confirmText: string;
  danger?: boolean;
}

export async function confirmDialog({ title, text, confirmText, danger = false }: ConfirmOptions) {
  const result = await Swal.fire({
    title,
    text,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: confirmText,
    background: "#12121f",
    color: "#ececf5",
    confirmButtonColor: danger ? "#ef4444" : "#7c5cff",
    cancelButtonColor: "#25253b",
  });
  return result.isConfirmed;
}
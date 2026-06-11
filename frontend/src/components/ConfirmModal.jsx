function ConfirmModal({ confirm, onClose }) {
    return (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
            <div className="bg-white rounded-2xl border border-gray-200 p-6 w-full max-w-sm flex flex-col gap-5">
                <div>
                    <p className="text-base font-medium text-gray-900">Konfirmasi</p>
                    <p className="text-sm text-gray-400 mt-1">Apakah kamu yakin ingin melanjutkan?</p>
                </div>
                <div className="flex gap-2 justify-end">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 rounded-lg border border-gray-200 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer"
                    >
                        Batal
                    </button>
                    <button
                        onClick={confirm}
                        className="px-4 py-2 rounded-lg bg-blue-50 text-sm text-blue-700 font-medium hover:bg-blue-100 cursor-pointer"
                    >
                        Lanjutkan
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ConfirmModal
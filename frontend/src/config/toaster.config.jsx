import { Toaster, toast } from "react-hot-toast";

function CustomToaster() {
    return (
        <Toaster
            position="top-center"
            toastOptions={{
                duration: 2000,
                style: {
                    fontSize: '14px',
                    padding: '12px 20px',
                    borderRadius: '12px',
                    background: '#18181b',
                    color: '#fff',
                },

                success: {
                    style: {
                        background: '#16a34a',
                    },
                },

                error: {
                    style: {
                        background: '#dc2626',
                    },
                },
            }}
        />
    )
}

export default CustomToaster
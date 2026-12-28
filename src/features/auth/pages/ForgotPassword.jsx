import useForgotPassword from "@/features/auth/hooks/useForgotPassword";
import ForgotPasswordForm from "@/features/auth/components/ForgotPasswordForm";
import Preloader from "@/shared/components/Preloader";

const ForgotPassword = () => {
    const { username, isLoading, goToLogin, handleSubmit, setUsername } =
        useForgotPassword();

    if (isLoading) return <Preloader />;

    return (
        <div className="min-h-screen bg-green-50 flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="bg-white rounded-lg shadow-xl p-8">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                            <svg
                                className="w-8 h-8 text-emerald-600"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
                                />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-green-900 mb-2">
                            Forgot Password?
                        </h2>
                        <p className="text-gray-600">
                            Enter your username and we'll send you a password reset link
                        </p>
                    </div>

                    {/* Form */}
                    <ForgotPasswordForm
                        username={username}
                        isLoading={isLoading}
                        handleSubmit={handleSubmit}
                        setUsername={setUsername}
                    />

                    {/* Footer */}
                    <div className="mt-8 text-center">
                        <button
                            onClick={goToLogin}
                            className="text-sm text-gray-600 hover:text-gray-900 flex items-center justify-center transition-colors duration-200"
                        >
                            <svg
                                className="w-4 h-4 mr-2"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                                />
                            </svg>
                            Back to Login
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;

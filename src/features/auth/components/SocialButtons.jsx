// Google SVG icon
const GoogleIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

// Apple SVG icon
const AppleIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.073 10.117c-.033-2.737 2.232-4.053 2.335-4.11-1.272-1.859-3.251-2.113-3.951-2.141-1.675-.17-3.27.983-4.12.983-.85 0-2.144-.963-3.547-.935-1.844.028-3.541 1.071-4.49 2.715-1.916 3.32-.49 8.23 1.367 10.92.909 1.312 1.99 2.784 3.41 2.729 1.366-.055 1.883-.881 3.53-.881s2.112.881 3.558.854c1.472-.027 2.404-1.339 3.307-2.657 1.043-1.523 1.474-3.001 1.498-3.078-.032-.014-2.881-1.104-2.911-4.398zM15.42 5.056c.75-.908 1.256-2.17 1.117-3.435-1.087.044-2.402.724-3.181 1.631-.698.804-1.309 2.1-1.149 3.33 1.21.094 2.463-.618 3.213-1.526z" />
  </svg>
);

export default function SocialButtons({ label = "Or register with" }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          className="flex items-center justify-center gap-2 py-3 px-4 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 active:scale-95 transition-all"
        >
          <GoogleIcon />
          Google
        </button>
        <button
          type="button"
          className="flex items-center justify-center gap-2 py-3 px-4 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 active:scale-95 transition-all"
        >
          <AppleIcon />
          Apple
        </button>
      </div>

      {/* Divider */}
      <div className="relative flex items-center py-1">
        <div className="flex-grow border-t border-gray-200" />
        <span className="flex-shrink mx-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">
          {label}
        </span>
        <div className="flex-grow border-t border-gray-200" />
      </div>
    </div>
  );
}

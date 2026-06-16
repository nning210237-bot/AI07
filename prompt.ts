@tailwind base;
@tailwind components;
@tailwind utilities;

:root { color-scheme: light; }
body { margin: 0; background: #f8f7fb; color: #101828; }
.input { width: 100%; border: 1px solid #d0d5dd; border-radius: 12px; padding: 10px 12px; background: white; outline: none; }
.input:focus { border-color: #d9488b; box-shadow: 0 0 0 3px rgba(217,72,139,.12); }
.btn-primary { border-radius: 12px; background: #d9488b; color: white; padding: 12px 16px; font-weight: 700; }
.btn-secondary { border-radius: 12px; border: 1px solid #d0d5dd; background: white; padding: 12px 16px; font-weight: 700; }
.card { background: white; border: 1px solid #ece7f0; border-radius: 20px; box-shadow: 0 8px 24px rgba(16,24,40,.06); }

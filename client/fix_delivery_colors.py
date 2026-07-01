import os

replacements = {
    "text-[var(--color-text-primary)]": "text-slate-900 dark:text-slate-50",
    "text-[var(--color-text-secondary)]": "text-slate-600 dark:text-slate-400",
    "text-[var(--color-text-muted)]": "text-slate-500 dark:text-slate-400",
    "bg-[var(--color-bg-primary)]": "bg-slate-50 dark:bg-slate-900",
    "bg-[var(--color-bg-secondary)]": "bg-white dark:bg-slate-800",
    "bg-[var(--color-bg-tertiary)]": "bg-slate-100 dark:bg-slate-900/50",
    "border-[var(--color-border)]": "border-slate-200 dark:border-slate-700",
    "var(--color-primary)": "#10b981", # Replace var(--color-primary) in text-/bg-/border- with emerald-500 equivalent if needed, or just let it be. Actually, var(--color-primary) might be blue. Wait, I used emerald manually for Swiggy feel. But in layout it says selection:bg-[var(--color-primary)]. Let's replace var(--color-primary) with emerald-500 where it's used inside text-[var(--color-primary)]
    "text-[var(--color-primary)]": "text-emerald-600 dark:text-emerald-500",
    "bg-[var(--color-primary)]": "bg-emerald-600 dark:bg-emerald-500",
    "border-[var(--color-primary)]": "border-emerald-600 dark:border-emerald-500",
    "var(--color-primary-rgb)": "16,185,129",
}

delivery_dir = r"d:\Desktop\back\restnew - Copy\Pinesphere-POS-System\client\app\delivery"

for root, _, files in os.walk(delivery_dir):
    for file in files:
        if file.endswith((".tsx", ".ts")):
            filepath = os.path.join(root, file)
            with open(filepath, "r", encoding="utf-8") as f:
                content = f.read()
                
            original = content
            for old, new in replacements.items():
                content = content.replace(old, new)
                
            if content != original:
                with open(filepath, "w", encoding="utf-8") as f:
                    f.write(content)
                print(f"Updated {filepath}")

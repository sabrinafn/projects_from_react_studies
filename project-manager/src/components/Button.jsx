const variants = {
    primary: "bg-stone-700 text-stone-400 hover:bg-stone-600 hover:text-stone-100",
    secondary: "border border-stone-300 text-stone-700 hover:bg-stone-100",
}

export default function Button({children, variant = "primary", ...props}) {
    
    return (
        <button 
        className={`px-4 py-2 text-xs md:text-base rounded-md ${variants[variant]}`}
        {...props}>
            {children}
        </button>
    )
}
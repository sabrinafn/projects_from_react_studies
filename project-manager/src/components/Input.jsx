export default function Input({ label, textarea, ...props }) {

    const inputClasses = "w-full p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-stone-600 focus:border-stone-600 focus:bg-stone-50"

    return (
        <p className="flex flex-col gap-1 my-4">
            <label className="text-sm font-bold uppercase text-stone-500">{label}</label>
            {textarea ? <textarea className={inputClasses} {...props} /> : <input className={inputClasses} {...props} />}
        </p>
    )
}
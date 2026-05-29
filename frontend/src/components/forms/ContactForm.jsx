export default function ContentForm() {
    return (
        <form className="p-4 text-white">
            <input placeholder="Title" className="block mb-2" />
            <textarea placeholder="Content"></textarea>
            <button>Submit</button>
        </form>
    );
}
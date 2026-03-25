export const InputArea = () => {
  const [value, setValue] = useState("");

  return (
    <div className="p-3 border-t flex gap-2">
      <textarea
        className="flex-1 resize-none"
        rows={1}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            console.log("send");
          }
        }}
      />

      <button disabled={!value}>Отправить</button>
      <button>Стоп</button>
      <button>📎</button>
    </div>
  );
};
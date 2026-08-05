import { useState ,useEffect} from "react";

function TaskForm({ onAddTask ,editingTask,onUpdateTask,onToggleForm}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
 
  console.log("reached TaskForm",editingTask);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
         return;
    }
    if(editingTask){
        const updatedTask={
          ...editingTask,
          title,
          description,
        };
        onUpdateTask(updatedTask);
    }
    else{
      const task = {
      id: Date.now(),
      title,
      description,
      status: "Pending",
     };
     onAddTask(task);
      setTitle("");
     setDescription("");

    }
    setTitle("")
    setDescription("")
  };

   useEffect(()=>{
      if(editingTask){
        setTitle(editingTask.title);
        setDescription(editingTask.description);
      }
    },[editingTask]);

  return (
  <div
    className="
      fixed inset-0
      bg-black/50
      flex items-center justify-center
      z-50
    "
  >
    <form
      onSubmit={handleSubmit}
      className="
        bg-white
        w-[90%]
        max-w-md
        p-6
        rounded-xl
        shadow-2xl
        flex flex-col
        gap-4
      "
    >
      <h2 className="text-2xl font-bold text-center text-gray-800">
        {editingTask ? "Edit Task" : "Add Task"}
      </h2>

      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="
          border border-gray-300
          rounded-lg
          px-3 py-2
          focus:outline-none
          focus:ring-2
          focus:ring-purple-500
        "
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows="4"
        className="
          border border-gray-300
          rounded-lg
          px-3 py-2
          resize-none
          focus:outline-none
          focus:ring-2
          focus:ring-purple-500
        "
      />

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={() => {
            setTitle("");
            setDescription("");
            onToggleForm();
          }}
          className="
            px-4 py-2
            rounded-lg
            bg-gray-200
            hover:bg-gray-300
            transition
          "
        >
          Cancel
        </button>

        <button
          type="submit"
          className="
            px-4 py-2
            rounded-lg
            bg-purple-600
            text-white
            hover:bg-purple-700
            transition
          "
        >
          {editingTask ? "Save Changes" : "Add Task"}
        </button>
      </div>
    </form>
  </div>
);
}

export default TaskForm;
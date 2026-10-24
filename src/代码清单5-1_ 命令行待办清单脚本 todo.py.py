# todo.py 雏形：先只做添加与查看
todos = []
def add(text):
    todos.append({"text": text, "done": False})
def show():
    for i, t in enumerate(todos, 1):
        print(f"{i}. {t['text']}")
add("买牛奶")
show()
document.addEventListener('DOMContentLoaded', () => {
	const form = document.getElementById('todo-form');
	const input = document.getElementById('new-todo');
	const addBtn = document.getElementById('add-btn');
	const list = document.getElementById('todo-list');

	function createTodoItem(text) {
		const li = document.createElement('li');
		li.className = 'todo-item';

		const checkbox = document.createElement('input');
		checkbox.type = 'checkbox';
		checkbox.className = 'todo-checkbox';

		const textSpan = document.createElement('span');
		textSpan.className = 'todo-text';
		textSpan.textContent = text;

		checkbox.addEventListener('change', () => {
			textSpan.classList.toggle('completed', checkbox.checked);
		});

		const delBtn = document.createElement('button');
		delBtn.type = 'button';
		delBtn.className = 'delete-btn';
		delBtn.textContent = '削除';
		delBtn.addEventListener('click', () => {
			li.remove();
			input.focus();
		});

		li.appendChild(checkbox);
		li.appendChild(textSpan);
		li.appendChild(delBtn);
		return li;
	}

	function addTodo() {
		const value = input.value.trim();
		if (!value) return;
		const item = createTodoItem(value);
		list.appendChild(item);
		input.value = '';
		input.focus();
	}

	addBtn.addEventListener('click', addTodo);

	input.addEventListener('keydown', (e) => {
		if (e.key === 'Enter') addTodo();
	});

	// Optional: prevent form submission reloading page
	form.addEventListener('submit', (e) => e.preventDefault());
});

// Register service worker for PWA (if available)
if ('serviceWorker' in navigator) {
	window.addEventListener('load', () => {
		navigator.serviceWorker.register('sw.js')
			.then(reg => console.log('ServiceWorker registered:', reg.scope))
			.catch(err => console.warn('ServiceWorker registration failed:', err));
	});
}


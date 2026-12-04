Vue.createApp({
    // 【1-1】data()：データの用意
    data() {
        return {
            newTask: "",
            tasks: [],
            // 【2-2】
            nextId: 1
        };
    },

    // 【1-4】methods：タスクの追加処理
    methods: {
        addTask() {
            // 【2-2】タスクをオブジェクトとして配列に追加
            this.tasks.push({
                id: this.nextId,
                title: this.newTask,
                // 【3-1】completed：タスクの初期状態を設定
                completed: false
            });

            this.nextId++;
            this.newTask = "";

            // 【5-2】タスク追加後にデータを保存
            this.saveTasks();
        },

        // 【4-2】methods：指定したタスクを削除
        deleteTask(id) {
            this.tasks = this.tasks.filter(task => {
                return task.id !== id;
            });

            // 【5-3】タスク削除後にデータを保存
            this.saveTasks();
        },

        // 【5-4】methods：localStorageにデータを保存
        saveTasks() {
            localStorage.setItem(
                "tasks",
                JSON.stringify(this.tasks)
            );
        }
    },

    // 【6-1】mounted()：ページ読み込み後の処理
    mounted() {
        // 【6-2】localStorageから保存データを取得
        const savedTasks = localStorage.getItem("tasks");

        // 【6-3】保存データが存在する場合に配列へ復元
        if (savedTasks) {
            this.tasks = JSON.parse(savedTasks);

            // 【6-4】次に追加するタスクのIDを設定
            if (this.tasks.length > 0) {
                this.nextId = Math.max(
                    ...this.tasks.map(task => task.id)
                ) + 1;
            }
        }
    }
}).mount("#app");
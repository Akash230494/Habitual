// ==================== STORAGE MANAGER ====================
const StorageManager = {
    STORAGE_KEY: 'dailyTodoTracker',
    FIXED_TASKS_KEY: 'fixedTasks',
    FIXED_TASKS_COMPLETION_KEY: 'fixedTasksCompletion',

    // Load all data from localStorage
    loadData() {
        const data = localStorage.getItem(this.STORAGE_KEY);
        return data ? JSON.parse(data) : {};
    },

    // Save all data to localStorage
    saveData(data) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    },

    // Get tasks for a specific date
    getTasksForDate(date) {
        const data = this.loadData();
        return data[date] || [];
    },

    // Save tasks for a specific date
    saveTasksForDate(date, tasks) {
        const data = this.loadData();
        data[date] = tasks;
        this.saveData(data);
    },

    // Get fixed tasks list
    getFixedTasks() {
        const data = localStorage.getItem(this.FIXED_TASKS_KEY);
        return data ? JSON.parse(data) : [];
    },

    // Save fixed tasks list
    saveFixedTasks(fixedTasks) {
        localStorage.setItem(this.FIXED_TASKS_KEY, JSON.stringify(fixedTasks));
    },

    // Get fixed tasks completion data
    getFixedTasksCompletion() {
        const data = localStorage.getItem(this.FIXED_TASKS_COMPLETION_KEY);
        return data ? JSON.parse(data) : {};
    },

    // Save fixed tasks completion data
    saveFixedTasksCompletion(completionData) {
        localStorage.setItem(this.FIXED_TASKS_COMPLETION_KEY, JSON.stringify(completionData));
    },

    // Get completion status for a specific date
    getFixedTasksCompletionForDate(date) {
        const completionData = this.getFixedTasksCompletion();
        return completionData[date] || {};
    },

    // Save completion status for a specific date
    saveFixedTasksCompletionForDate(date, completion) {
        const completionData = this.getFixedTasksCompletion();
        completionData[date] = completion;
        this.saveFixedTasksCompletion(completionData);
    },

    // Get thought for a specific date
    getThoughtForDate(date) {
        const data = localStorage.getItem('dailyThoughts');
        if (!data) return '';
        const thoughts = JSON.parse(data);
        return thoughts[date] || '';
    },

    // Save thought for a specific date
    saveThoughtForDate(date, thought) {
        const data = localStorage.getItem('dailyThoughts');
        const thoughts = data ? JSON.parse(data) : {};
        thoughts[date] = thought.trim();
        localStorage.setItem('dailyThoughts', JSON.stringify(thoughts));
    }
};

// ==================== DATE UTILITIES ====================
const DateUtils = {
    // Minimum date (February 2, 2026)
    MIN_DATE: '2026-02-02',

    // Get today's date in YYYY-MM-DD format
    getTodayString() {
        return this.formatDate(new Date());
    },

    // Format date object to YYYY-MM-DD
    formatDate(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    },

    // Parse date string to Date object
    parseDate(dateString) {
        return new Date(dateString + 'T00:00:00');
    },

    // Get human-readable date (e.g., "Monday, February 3, 2026")
    getReadableDate(dateString) {
        const date = this.parseDate(dateString);
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    },

    // Get short date format (e.g., "Feb 3, 2026")
    getShortDate(dateString) {
        const date = this.parseDate(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    },

    // Check if date is today
    isToday(dateString) {
        return dateString === this.getTodayString();
    },

    // Get previous day
    getPreviousDay(dateString) {
        const date = this.parseDate(dateString);
        date.setDate(date.getDate() - 1);
        const prevDate = this.formatDate(date);
        // Don't go before minimum date
        return prevDate >= this.MIN_DATE ? prevDate : dateString;
    },

    // Get next day
    getNextDay(dateString) {
        const date = this.parseDate(dateString);
        date.setDate(date.getDate() + 1);
        const nextDate = this.formatDate(date);
        const today = this.getTodayString();
        // Don't go beyond today
        return nextDate <= today ? nextDate : dateString;
    },

    // Get last N days including today
    getLastNDays(n) {
        const dates = [];
        const today = new Date();
        for (let i = n - 1; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(today.getDate() - i);
            dates.push(this.formatDate(date));
        }
        return dates;
    },

    // Get all dates in current month
    getCurrentMonthDates() {
        const today = new Date();
        const year = today.getFullYear();
        const month = today.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        
        const dates = [];
        for (let d = new Date(firstDay); d <= lastDay; d.setDate(d.getDate() + 1)) {
            dates.push(this.formatDate(new Date(d)));
        }
        return dates;
    },

    // Get month name and year
    getMonthYearString() {
        const today = new Date();
        return today.toLocaleDateString('en-US', {
            month: 'long',
            year: 'numeric'
        });
    }
};

// ==================== DATE NAVIGATOR ====================
const DateNavigator = {
    selectedDate: DateUtils.getTodayString(),

    // Set selected date
    setDate(dateString) {
        // Ensure date is within valid range
        const today = DateUtils.getTodayString();
        if (dateString < DateUtils.MIN_DATE) {
            this.selectedDate = DateUtils.MIN_DATE;
        } else if (dateString > today) {
            this.selectedDate = today;
        } else {
            this.selectedDate = dateString;
        }
        this.updateUI();
        this.onDateChange();
    },

    // Get selected date
    getDate() {
        return this.selectedDate;
    },

    // Go to previous day
    previousDay() {
        const prevDate = DateUtils.getPreviousDay(this.selectedDate);
        if (prevDate !== this.selectedDate) {
            this.setDate(prevDate);
        }
    },

    // Go to next day
    nextDay() {
        const nextDate = DateUtils.getNextDay(this.selectedDate);
        if (nextDate !== this.selectedDate) {
            this.setDate(nextDate);
        }
    },

    // Go to today
    goToToday() {
        this.setDate(DateUtils.getTodayString());
    },

    // Update UI elements
    updateUI() {
        const datePicker = document.getElementById('datePicker');
        const dateTitle = document.getElementById('dateTitle');
        const currentDate = document.getElementById('currentDate');
        const prevBtn = document.getElementById('prevDateBtn');
        const nextBtn = document.getElementById('nextDateBtn');

        if (datePicker) {
            datePicker.value = this.selectedDate;
            datePicker.max = DateUtils.getTodayString();
        }

        if (dateTitle) {
            if (DateUtils.isToday(this.selectedDate)) {
                dateTitle.textContent = 'Today';
            } else {
                dateTitle.textContent = DateUtils.getShortDate(this.selectedDate);
            }
        }

        if (currentDate) {
            currentDate.textContent = DateUtils.getReadableDate(this.selectedDate);
        }

        // Enable/disable navigation buttons
        if (prevBtn) {
            prevBtn.disabled = this.selectedDate <= DateUtils.MIN_DATE;
        }
        if (nextBtn) {
            nextBtn.disabled = this.selectedDate >= DateUtils.getTodayString();
        }
    },

    // Callback when date changes
    onDateChange() {
        // This will be set by the App module
        if (this.onDateChangeCallback) {
            this.onDateChangeCallback();
        }
    }
};

// ==================== TASK MANAGER ====================
const TaskManager = {
    // Generate unique ID
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },

    // Get current selected date
    getCurrentDate() {
        return DateNavigator.getDate();
    },

    // Add a new task
    addTask(text) {
        if (!text.trim()) return;

        const date = this.getCurrentDate();
        const tasks = StorageManager.getTasksForDate(date);
        const newTask = {
            id: this.generateId(),
            text: text.trim(),
            done: false
        };
        tasks.push(newTask);
        StorageManager.saveTasksForDate(date, tasks);
        return newTask;
    },

    // Update task text
    updateTask(taskId, newText) {
        const date = this.getCurrentDate();
        const tasks = StorageManager.getTasksForDate(date);
        const task = tasks.find(t => t.id === taskId);
        if (task) {
            task.text = newText.trim();
            StorageManager.saveTasksForDate(date, tasks);
        }
    },

    // Toggle task completion
    toggleTask(taskId) {
        const date = this.getCurrentDate();
        const tasks = StorageManager.getTasksForDate(date);
        const task = tasks.find(t => t.id === taskId);
        if (task) {
            task.done = !task.done;
            StorageManager.saveTasksForDate(date, tasks);
        }
    },

    // Delete a task
    deleteTask(taskId) {
        const date = this.getCurrentDate();
        const tasks = StorageManager.getTasksForDate(date);
        const filteredTasks = tasks.filter(t => t.id !== taskId);
        StorageManager.saveTasksForDate(date, filteredTasks);
    },

    // Get tasks for current selected date
    getTasks() {
        return StorageManager.getTasksForDate(this.getCurrentDate());
    }
};

// ==================== FIXED TASKS MANAGER ====================
const FixedTasksManager = {
    // Generate unique ID
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },

    // Get current selected date
    getCurrentDate() {
        return DateNavigator.getDate();
    },

    // Get all fixed tasks
    getFixedTasks() {
        return StorageManager.getFixedTasks();
    },

    // Add a new fixed task
    addFixedTask(text) {
        if (!text.trim()) return;

        const fixedTasks = this.getFixedTasks();
        const newFixedTask = {
            id: this.generateId(),
            text: text.trim()
        };
        fixedTasks.push(newFixedTask);
        StorageManager.saveFixedTasks(fixedTasks);
        return newFixedTask;
    },

    // Update fixed task text
    updateFixedTask(taskId, newText) {
        const fixedTasks = this.getFixedTasks();
        const task = fixedTasks.find(t => t.id === taskId);
        if (task) {
            task.text = newText.trim();
            StorageManager.saveFixedTasks(fixedTasks);
        }
    },

    // Delete a fixed task
    deleteFixedTask(taskId) {
        const fixedTasks = this.getFixedTasks();
        const filteredTasks = fixedTasks.filter(t => t.id !== taskId);
        StorageManager.saveFixedTasks(filteredTasks);
    },

    // Toggle fixed task completion for selected date
    toggleFixedTaskCompletion(taskId) {
        const date = this.getCurrentDate();
        const completion = StorageManager.getFixedTasksCompletionForDate(date);
        completion[taskId] = !completion[taskId];
        StorageManager.saveFixedTasksCompletionForDate(date, completion);
    },

    // Get completion status for a fixed task on a specific date
    isFixedTaskCompleted(taskId, date = null) {
        if (!date) date = this.getCurrentDate();
        const completion = StorageManager.getFixedTasksCompletionForDate(date);
        return completion[taskId] === true;
    },

    // Get all fixed tasks with selected date's completion status
    getFixedTasksWithStatus() {
        const fixedTasks = this.getFixedTasks();
        const date = this.getCurrentDate();
        const completion = StorageManager.getFixedTasksCompletionForDate(date);
        
        return fixedTasks.map(task => ({
            ...task,
            done: completion[task.id] === true
        }));
    }
};

// ==================== STATISTICS CALCULATOR ====================
const StatsCalculator = {
    // Calculate stats for a single date (regular tasks only)
    calculateDayStats(tasks) {
        const total = tasks.length;
        const completed = tasks.filter(t => t.done).length;
        const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
        return { total, completed, percentage };
    },

    // Calculate stats for fixed tasks on a single date
    calculateFixedTasksDayStats(date) {
        const fixedTasks = FixedTasksManager.getFixedTasks();
        const completion = StorageManager.getFixedTasksCompletionForDate(date);
        const total = fixedTasks.length;
        const completed = fixedTasks.filter(task => completion[task.id] === true).length;
        const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
        return { total, completed, percentage };
    },

    // Calculate combined stats for a single date
    calculateCombinedDayStats(date) {
        const regularTasks = StorageManager.getTasksForDate(date);
        const regularStats = this.calculateDayStats(regularTasks);
        const fixedStats = this.calculateFixedTasksDayStats(date);
        
        const total = regularStats.total + fixedStats.total;
        const completed = regularStats.completed + fixedStats.completed;
        const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
        
        return {
            total,
            completed,
            percentage,
            regular: regularStats,
            fixed: fixedStats
        };
    },

    // Calculate stats for multiple dates
    calculatePeriodStats(dates) {
        let totalTasks = 0;
        let completedTasks = 0;
        let totalFixedTasks = 0;
        let completedFixedTasks = 0;
        const dailyStats = [];

        dates.forEach(date => {
            const regularTasks = StorageManager.getTasksForDate(date);
            const regularStats = this.calculateDayStats(regularTasks);
            const fixedStats = this.calculateFixedTasksDayStats(date);
            
            totalTasks += regularStats.total;
            completedTasks += regularStats.completed;
            totalFixedTasks += fixedStats.total;
            completedFixedTasks += fixedStats.completed;
            
            const combinedTotal = regularStats.total + fixedStats.total;
            if (combinedTotal > 0) {
                dailyStats.push({
                    date,
                    regular: regularStats,
                    fixed: fixedStats,
                    total: combinedTotal,
                    completed: regularStats.completed + fixedStats.completed,
                    percentage: combinedTotal > 0 ? Math.round(((regularStats.completed + fixedStats.completed) / combinedTotal) * 100) : 0
                });
            }
        });

        const totalCombined = totalTasks + totalFixedTasks;
        const completedCombined = completedTasks + completedFixedTasks;
        const percentage = totalCombined > 0 ? Math.round((completedCombined / totalCombined) * 100) : 0;
        
        return {
            totalTasks,
            completedTasks,
            totalFixedTasks,
            completedFixedTasks,
            totalCombined,
            completedCombined,
            percentage,
            dailyStats
        };
    }
};

// ==================== UI RENDERER ====================
const UIRenderer = {
    // Render thought for the day
    renderThought() {
        const thoughtInput = document.getElementById('thoughtInput');
        const selectedDate = DateNavigator.getDate();
        const thought = StorageManager.getThoughtForDate(selectedDate);
        
        if (thoughtInput) {
            thoughtInput.value = thought;
        }
    },

    // Render fixed tasks for today
    renderFixedTasks() {
        const fixedTasksList = document.getElementById('fixedTasksList');
        const fixedTasks = FixedTasksManager.getFixedTasksWithStatus();

        if (fixedTasks.length === 0) {
            fixedTasksList.innerHTML = `
                <div class="empty-state-small">
                    <p>No daily habits set. Click "Manage" to add habits like Gym, Meditation, Walk, etc.</p>
                </div>
            `;
            return;
        }

        fixedTasksList.innerHTML = fixedTasks.map(task => `
            <div class="fixed-task-item ${task.done ? 'completed' : ''}" data-fixed-task-id="${task.id}">
                <input 
                    type="checkbox" 
                    class="fixed-task-checkbox" 
                    ${task.done ? 'checked' : ''}
                    data-fixed-task-id="${task.id}"
                >
                <label class="fixed-task-label">${this.escapeHtml(task.text)}</label>
            </div>
        `).join('');
    },

    // Render fixed tasks management list
    renderFixedTasksManagement() {
        const manageList = document.getElementById('fixedTasksManageList');
        const fixedTasks = FixedTasksManager.getFixedTasks();

        if (fixedTasks.length === 0) {
            manageList.innerHTML = `
                <div class="empty-state-small">
                    <p>No habits yet. Add your first habit above!</p>
                </div>
            `;
            return;
        }

        manageList.innerHTML = fixedTasks.map(task => `
            <div class="fixed-task-manage-item" data-fixed-task-id="${task.id}">
                <div 
                    class="fixed-task-manage-text" 
                    contenteditable="true"
                    data-fixed-task-id="${task.id}"
                >${this.escapeHtml(task.text)}</div>
                <button class="btn-delete" data-fixed-task-id="${task.id}">Delete</button>
            </div>
        `).join('');
    },

    // Render today's tasks
    renderTodayTasks() {
        const taskList = document.getElementById('taskList');
        const tasksSectionTitle = document.getElementById('tasksSectionTitle');
        const selectedDate = DateNavigator.getDate();
        const tasks = TaskManager.getTasks();

        // Update section title and placeholder based on selected date
        if (tasksSectionTitle) {
            if (DateUtils.isToday(selectedDate)) {
                tasksSectionTitle.textContent = "📝 Today's Tasks";
            } else {
                tasksSectionTitle.textContent = "📝 Tasks";
            }
        }

        // Update task input placeholder
        const taskInput = document.getElementById('taskInput');
        if (taskInput) {
            if (DateUtils.isToday(selectedDate)) {
                taskInput.placeholder = "What do you want to accomplish today?";
            } else {
                taskInput.placeholder = `What did you accomplish on ${DateUtils.getShortDate(selectedDate)}?`;
            }
        }

        if (tasks.length === 0) {
            taskList.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">📭</div>
                    <p>No tasks for this date. Add one to get started!</p>
                </div>
            `;
        } else {
            taskList.innerHTML = tasks.map(task => `
                <div class="task-item ${task.done ? 'completed' : ''}" data-task-id="${task.id}">
                    <input 
                        type="checkbox" 
                        class="task-checkbox" 
                        ${task.done ? 'checked' : ''}
                        data-task-id="${task.id}"
                    >
                    <div 
                        class="task-text" 
                        contenteditable="true"
                        data-task-id="${task.id}"
                    >${this.escapeHtml(task.text)}</div>
                    <div class="task-actions">
                        <button class="btn-delete" data-task-id="${task.id}">Delete</button>
                    </div>
                </div>
            `).join('');
        }

        this.renderThought();
        this.renderFixedTasks();
        this.renderTodayStats();
    },

    // Render today's stats
    renderTodayStats() {
        const statsContainer = document.getElementById('todayStats');
        const selectedDate = DateNavigator.getDate();
        const stats = StatsCalculator.calculateCombinedDayStats(selectedDate);

        if (stats.total === 0) {
            statsContainer.innerHTML = '';
            return;
        }

        let statsHtml = `
            <div class="stats-content">
                <div>Overall Progress</div>
                <div class="percentage">${stats.percentage}%</div>
                <div>${stats.completed} of ${stats.total} total</div>
        `;

        if (stats.fixed.total > 0) {
            statsHtml += `
                <div class="stats-breakdown">
                    <div class="stat-breakdown-item">
                        <span>Habits:</span> ${stats.fixed.completed}/${stats.fixed.total}
                    </div>
                    <div class="stat-breakdown-item">
                        <span>Tasks:</span> ${stats.regular.completed}/${stats.regular.total}
                    </div>
                </div>
            `;
        }

        statsHtml += `</div>`;
        statsContainer.innerHTML = statsHtml;
    },

    // Render weekly report
    renderWeeklyReport() {
        const weeklyReport = document.getElementById('weeklyReport');
        const weeklyRange = document.getElementById('weeklyRange');
        const dates = DateUtils.getLastNDays(7);
        const stats = StatsCalculator.calculatePeriodStats(dates);

        weeklyRange.textContent = `${DateUtils.getReadableDate(dates[0])} - ${DateUtils.getReadableDate(dates[dates.length - 1])}`;

        if (stats.dailyStats.length === 0) {
            weeklyReport.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">📊</div>
                    <p>No tasks recorded in the last 7 days</p>
                </div>
            `;
            return;
        }

        // Overall weekly stats
        let html = `
            <div class="report-card">
                <h3>📈 Weekly Overview</h3>
                <div class="report-stats">
                    <div class="stat-item">
                        <span class="stat-label">Total (All)</span>
                        <span class="stat-value">${stats.totalCombined}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Completed</span>
                        <span class="stat-value">${stats.completedCombined}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Completion Rate</span>
                        <span class="stat-value">${stats.percentage}%</span>
                    </div>
                </div>
                <div class="report-stats" style="margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--border-color);">
                    <div class="stat-item">
                        <span class="stat-label">Habits</span>
                        <span class="stat-value">${stats.completedFixedTasks}/${stats.totalFixedTasks}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Tasks</span>
                        <span class="stat-value">${stats.completedTasks}/${stats.totalTasks}</span>
                    </div>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${stats.percentage}%"></div>
                </div>
            </div>
        `;

        // Daily breakdown
        stats.dailyStats.reverse().forEach(dayStat => {
            html += `
                <div class="report-card">
                    <h3>${DateUtils.getReadableDate(dayStat.date)}</h3>
                    <div class="report-stats">
                        <div class="stat-item">
                            <span class="stat-label">Completed / Total</span>
                            <span class="stat-value">${dayStat.completed} / ${dayStat.total}</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Completion Rate</span>
                            <span class="stat-value">${dayStat.percentage}%</span>
                        </div>
                    </div>
                    ${dayStat.fixed.total > 0 || dayStat.regular.total > 0 ? `
                    <div class="report-stats" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-light);">
                        <span>Habits: ${dayStat.fixed.completed}/${dayStat.fixed.total}</span>
                        <span>Tasks: ${dayStat.regular.completed}/${dayStat.regular.total}</span>
                    </div>
                    ` : ''}
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${dayStat.percentage}%"></div>
                    </div>
                </div>
            `;
        });

        weeklyReport.innerHTML = html;
    },

    // Render monthly report
    renderMonthlyReport() {
        const monthlyReport = document.getElementById('monthlyReport');
        const monthlyRange = document.getElementById('monthlyRange');
        const dates = DateUtils.getCurrentMonthDates();
        const stats = StatsCalculator.calculatePeriodStats(dates);

        monthlyRange.textContent = DateUtils.getMonthYearString();

        if (stats.dailyStats.length === 0) {
            monthlyReport.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">📊</div>
                    <p>No tasks recorded this month</p>
                </div>
            `;
            return;
        }

        // Overall monthly stats
        let html = `
            <div class="report-card">
                <h3>📅 Monthly Overview</h3>
                <div class="report-stats">
                    <div class="stat-item">
                        <span class="stat-label">Total (All)</span>
                        <span class="stat-value">${stats.totalCombined}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Completed</span>
                        <span class="stat-value">${stats.completedCombined}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Completion Rate</span>
                        <span class="stat-value">${stats.percentage}%</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Active Days</span>
                        <span class="stat-value">${stats.dailyStats.length}</span>
                    </div>
                </div>
                <div class="report-stats" style="margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--border-color);">
                    <div class="stat-item">
                        <span class="stat-label">Habits</span>
                        <span class="stat-value">${stats.completedFixedTasks}/${stats.totalFixedTasks}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Tasks</span>
                        <span class="stat-value">${stats.completedTasks}/${stats.totalTasks}</span>
                    </div>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${stats.percentage}%"></div>
                </div>
            </div>
        `;

        // Daily breakdown
        stats.dailyStats.reverse().forEach(dayStat => {
            html += `
                <div class="report-card">
                    <h3>${DateUtils.getReadableDate(dayStat.date)}</h3>
                    <div class="report-stats">
                        <div class="stat-item">
                            <span class="stat-label">Completed / Total</span>
                            <span class="stat-value">${dayStat.completed} / ${dayStat.total}</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Completion Rate</span>
                            <span class="stat-value">${dayStat.percentage}%</span>
                        </div>
                    </div>
                    ${dayStat.fixed.total > 0 || dayStat.regular.total > 0 ? `
                    <div class="report-stats" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-light);">
                        <span>Habits: ${dayStat.fixed.completed}/${dayStat.fixed.total}</span>
                        <span>Tasks: ${dayStat.regular.completed}/${dayStat.regular.total}</span>
                    </div>
                    ` : ''}
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${dayStat.percentage}%"></div>
                    </div>
                </div>
            `;
        });

        monthlyReport.innerHTML = html;
    },

    // Escape HTML to prevent XSS
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
};

// ==================== EVENT HANDLERS ====================
const EventHandlers = {
    // Initialize all event listeners
    init() {
        // Add task button
        document.getElementById('addTaskBtn').addEventListener('click', this.handleAddTask);

        // Add task on Enter key
        document.getElementById('taskInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleAddTask();
            }
        });

        // Task list event delegation
        document.getElementById('taskList').addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-delete')) {
                this.handleDeleteTask(e.target.dataset.taskId);
            }
        });

        document.getElementById('taskList').addEventListener('change', (e) => {
            if (e.target.classList.contains('task-checkbox')) {
                this.handleToggleTask(e.target.dataset.taskId);
            }
        });

        document.getElementById('taskList').addEventListener('blur', (e) => {
            if (e.target.classList.contains('task-text')) {
                this.handleUpdateTask(e.target.dataset.taskId, e.target.textContent);
            }
        }, true);

        // Prevent Enter key from creating new line in contenteditable
        document.getElementById('taskList').addEventListener('keypress', (e) => {
            if (e.target.classList.contains('task-text') && e.key === 'Enter') {
                e.preventDefault();
                e.target.blur();
            }
        });

        // Fixed tasks event delegation
        document.getElementById('fixedTasksList').addEventListener('change', (e) => {
            if (e.target.classList.contains('fixed-task-checkbox')) {
                this.handleToggleFixedTask(e.target.dataset.fixedTaskId);
            }
        });

        // Fixed tasks management modal
        document.getElementById('manageFixedTasksBtn').addEventListener('click', () => {
            this.openFixedTasksModal();
        });

        document.getElementById('closeModalBtn').addEventListener('click', () => {
            this.closeFixedTasksModal();
        });

        document.getElementById('fixedTasksModal').addEventListener('click', (e) => {
            if (e.target.id === 'fixedTasksModal') {
                this.closeFixedTasksModal();
            }
        });

        // Add fixed task
        document.getElementById('addFixedTaskBtn').addEventListener('click', this.handleAddFixedTask);

        document.getElementById('fixedTaskInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleAddFixedTask();
            }
        });

        // Fixed tasks management list event delegation
        document.getElementById('fixedTasksManageList').addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-delete')) {
                this.handleDeleteFixedTask(e.target.dataset.fixedTaskId);
            }
        });

        document.getElementById('fixedTasksManageList').addEventListener('blur', (e) => {
            if (e.target.classList.contains('fixed-task-manage-text')) {
                this.handleUpdateFixedTask(e.target.dataset.fixedTaskId, e.target.textContent);
            }
        }, true);

        document.getElementById('fixedTasksManageList').addEventListener('keypress', (e) => {
            if (e.target.classList.contains('fixed-task-manage-text') && e.key === 'Enter') {
                e.preventDefault();
                e.target.blur();
            }
        });

        // Tab navigation
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => this.handleTabSwitch(btn.dataset.tab));
        });

        // Date navigation
        document.getElementById('prevDateBtn').addEventListener('click', () => {
            DateNavigator.previousDay();
        });

        document.getElementById('nextDateBtn').addEventListener('click', () => {
            DateNavigator.nextDay();
        });

        document.getElementById('goToTodayBtn').addEventListener('click', () => {
            DateNavigator.goToToday();
        });

        document.getElementById('datePicker').addEventListener('change', (e) => {
            DateNavigator.setDate(e.target.value);
        });

        // Thought for the day
        document.getElementById('saveThoughtBtn').addEventListener('click', this.handleSaveThought);

        // Auto-save thought on blur (when user clicks away)
        document.getElementById('thoughtInput').addEventListener('blur', () => {
            this.handleSaveThought();
        });
    },

    handleAddTask() {
        const input = document.getElementById('taskInput');
        const text = input.value;
        
        if (text.trim()) {
            TaskManager.addTask(text);
            input.value = '';
            UIRenderer.renderTodayTasks();
        }
    },

    handleToggleTask(taskId) {
        TaskManager.toggleTask(taskId);
        UIRenderer.renderTodayTasks();
    },

    handleUpdateTask(taskId, newText) {
        if (newText.trim()) {
            TaskManager.updateTask(taskId, newText);
        }
        UIRenderer.renderTodayTasks();
    },

    handleDeleteTask(taskId) {
        if (confirm('Are you sure you want to delete this task?')) {
            TaskManager.deleteTask(taskId);
            UIRenderer.renderTodayTasks();
        }
    },

    handleTabSwitch(tab) {
        // Update active tab button
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tab}"]`).classList.add('active');

        // Show/hide sections
        document.querySelector('.today-section').classList.toggle('hidden', tab !== 'today');
        document.getElementById('weeklySection').classList.toggle('hidden', tab !== 'weekly');
        document.getElementById('monthlySection').classList.toggle('hidden', tab !== 'monthly');

        // Render appropriate view
        if (tab === 'weekly') {
            UIRenderer.renderWeeklyReport();
        } else if (tab === 'monthly') {
            UIRenderer.renderMonthlyReport();
        }
    },

    // Fixed tasks handlers
    handleToggleFixedTask(taskId) {
        FixedTasksManager.toggleFixedTaskCompletion(taskId);
        UIRenderer.renderTodayTasks();
    },

    openFixedTasksModal() {
        document.getElementById('fixedTasksModal').classList.remove('hidden');
        UIRenderer.renderFixedTasksManagement();
        document.getElementById('fixedTaskInput').focus();
    },

    closeFixedTasksModal() {
        document.getElementById('fixedTasksModal').classList.add('hidden');
        document.getElementById('fixedTaskInput').value = '';
    },

    handleAddFixedTask() {
        const input = document.getElementById('fixedTaskInput');
        const text = input.value;
        
        if (text.trim()) {
            FixedTasksManager.addFixedTask(text);
            input.value = '';
            UIRenderer.renderFixedTasksManagement();
            UIRenderer.renderTodayTasks();
        }
    },

    handleUpdateFixedTask(taskId, newText) {
        if (newText.trim()) {
            FixedTasksManager.updateFixedTask(taskId, newText);
            UIRenderer.renderFixedTasksManagement();
            UIRenderer.renderTodayTasks();
        }
    },

    handleDeleteFixedTask(taskId) {
        if (confirm('Are you sure you want to delete this habit? This will also remove all completion records.')) {
            FixedTasksManager.deleteFixedTask(taskId);
            UIRenderer.renderFixedTasksManagement();
            UIRenderer.renderTodayTasks();
        }
    },

    handleSaveThought() {
        const thoughtInput = document.getElementById('thoughtInput');
        const savedIndicator = document.getElementById('thoughtSavedIndicator');
        const selectedDate = DateNavigator.getDate();
        
        if (thoughtInput) {
            const thought = thoughtInput.value;
            StorageManager.saveThoughtForDate(selectedDate, thought);
            
            // Show saved indicator
            if (savedIndicator) {
                savedIndicator.classList.remove('hidden');
                setTimeout(() => {
                    savedIndicator.classList.add('hidden');
                }, 2000);
            }
        }
    }
};

// ==================== SERVICE WORKER REGISTRATION ====================
// Register service worker for PWA functionality (offline support)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./service-worker.js')
            .then((registration) => {
                console.log('Service Worker registered successfully:', registration.scope);
            })
            .catch((error) => {
                console.log('Service Worker registration failed:', error);
            });
    });
}

// ==================== APP INITIALIZATION ====================
const App = {
    init() {
        // Set up date navigator callback
        DateNavigator.onDateChangeCallback = () => {
            UIRenderer.renderTodayTasks();
        };

        // Initialize date navigator UI
        DateNavigator.updateUI();

        // Initialize event handlers
        EventHandlers.init();

        // Render initial view
        UIRenderer.renderTodayTasks();

        // Focus on input
        document.getElementById('taskInput').focus();
    }
};

// Start the app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => App.init());
} else {
    App.init();
}

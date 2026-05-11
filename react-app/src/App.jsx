import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('premium-tasks');
    if (savedTasks) {
      return JSON.parse(savedTasks);
    } else {
      return [
        { id: 1, text: 'Finalize quarterly report', completed: true },
        { id: 2, text: 'Review product design with the team', completed: false },
        { id: 3, text: 'Prepare presentation for stakeholders', completed: false }
      ];
    }
  });
  const [newTask, setNewTask] = useState('');
  const [filter, setFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem('premium-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    const task = {
      id: Date.now(),
      text: newTask.trim(),
      completed: false
    };
    setTasks([...tasks, task]);
    setNewTask('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const completedCount = tasks.filter(t => t.completed).length;
  const progress = tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);

  if (isLoading) {
    return (
      <div className="preloader-container">
        <div className="preloader-content text-center">
          <div className="app-logo-large mb-4">
            <i className="bi bi-check2-all text-white"></i>
          </div>
          <div className="custom-spinner mb-3"></div>
          <h3 className="preloader-title mb-1">Task Workspace</h3>
          <p className="preloader-subtitle text-secondary mb-0">Getting things ready...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container d-flex align-items-md-center justify-content-center min-vh-100 py-0 py-md-5">
      <div className="todo-wrapper w-100">
        <div className="todo-card shadow-lg d-flex flex-column h-100  rounded-5 overflow-hidden">
          
          {/* Header */}
          <div className="todo-header p-3 p-md-4 pb-0">
            <div className="d-flex align-items-center mb-3 mt-1">
              <div className="app-logo me-3">
                <i className="bi bi-check2-all text-white"></i>
              </div>
              <div>
                <h1 className="todo-title mb-0 fw-bold">Task Workspace</h1>
                <p className="todo-subtitle mb-0">Manage your daily objectives.</p>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="progress-container mt-4 mb-3">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="progress-label">Progress</span>
                <span className="progress-percentage">{progress}%</span>
              </div>
              <div className="progress" style={{ height: '8px' }}>
                <motion.div 
                  className="progress-bar custom-progress-bar" 
                  role="progressbar" 
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }} 
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  aria-valuenow={progress} 
                  aria-valuemin="0" 
                  aria-valuemax="100"
                ></motion.div>
              </div>
            </div>
          </div>

          {/* Input Form */}
          <div className="todo-input-section p-3 p-md-4">
            <form onSubmit={addTask} className="todo-form">
              <div className="input-wrapper d-flex align-items-center">
                <div className="input-icon-wrapper ps-3 text-secondary">
                  <i className="bi bi-list-check"></i>
                </div>
                <input
                  type="text"
                  className="form-control premium-input shadow-none"
                  placeholder="What needs to be done?"
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                />
                <button 
                  className="btn premium-add-btn d-flex align-items-center justify-content-center" 
                  type="submit"
                  disabled={!newTask.trim()}
                  title="Add Task"
                >
                  <i className="bi bi-arrow-up-short fs-3"></i>
                </button>
              </div>
            </form>
          </div>

          {/* Filter Tabs */}
          <div className="todo-filters px-3 px-md-4 mb-2 d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 gap-sm-0">
            <div className="filter-group d-flex gap-1 gap-md-2 w-100 justify-content-between justify-content-sm-start">
              <button 
                className={`btn filter-btn flex-fill flex-sm-grow-0 ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
              >
                All
              </button>
              <button 
                className={`btn filter-btn flex-fill flex-sm-grow-0 ${filter === 'active' ? 'active' : ''}`}
                onClick={() => setFilter('active')}
              >
                Active
              </button>
              <button 
                className={`btn filter-btn flex-fill flex-sm-grow-0 ${filter === 'completed' ? 'active' : ''}`}
                onClick={() => setFilter('completed')}
              >
                Completed
              </button>
            </div>
            <span className="task-count text-end w-100 w-sm-auto mt-2 mt-sm-0">
              {tasks.filter(t => !t.completed).length} items left
            </span>
          </div>

          {/* Task List */}
          <div className="todo-list-container p-3 p-md-4 pt-2 flex-grow-1 overflow-auto">
            <AnimatePresence mode="wait">
              {filteredTasks.length === 0 ? (
                <motion.div 
                  key="empty-state"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="empty-state text-center py-5"
                >
                  <div className="empty-icon-wrapper mb-3">
                    <i className="bi bi-check2-circle"></i>
                  </div>
                  <h5 className="empty-title">All Caught Up!</h5>
                  <p className="empty-subtitle">You have no tasks in this view.</p>
                </motion.div>
              ) : (
                <motion.ul 
                  key="task-list"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="list-group list-group-flush premium-list"
                >
                  <AnimatePresence>
                    {filteredTasks.map(task => (
                      <motion.li 
                        layout
                        key={task.id} 
                        initial={{ opacity: 0, y: -10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95, x: 20 }}
                        transition={{ duration: 0.2, layout: { duration: 0.3, type: "spring", bounce: 0.2 } }}
                        className="list-group-item task-item d-flex align-items-start align-items-sm-center flex-column flex-sm-row gap-2 gap-sm-0"
                      >
                        <label className="task-checkbox-container d-flex align-items-start align-items-sm-center flex-grow-1 cursor-pointer m-0 w-100">
                          <div className="mt-1 mt-sm-0">
                            <input 
                              type="checkbox" 
                              className="custom-checkbox"
                              checked={task.completed}
                              onChange={() => toggleTask(task.id)}
                            />
                          </div>
                          <span className={`task-text ms-3 ${task.completed ? 'completed-text' : ''}`}>
                            {task.text}
                          </span>
                        </label>
                        <button 
                          className="btn delete-btn p-2 ms-sm-2 align-self-end align-self-sm-auto"
                          onClick={() => deleteTask(task.id)}
                          title="Delete task"
                        >
                          <i className="bi bi-trash3"></i> <span className="d-sm-none ms-1 text-danger">Delete</span>
                        </button>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
          
        </div>
      </div>
    </div>
  );
}
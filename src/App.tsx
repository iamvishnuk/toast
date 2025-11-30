import './App.css';
import useNotification from './hooks/use-notification';

function App() {
  const { NotificationComponent, triggerNotification } =
    useNotification('bottom-right');

  return (
    <div>
      <div style={{ display: 'flex', gap: '10px' }}>
        <button
          className='triggerBtn'
          onClick={() =>
            triggerNotification({
              type: 'success',
              message: 'New Notification',
              duration: 3000,
              onClose: () => {}
            })
          }
        >
          Success
        </button>
        <button
          className='triggerBtn'
          onClick={() =>
            triggerNotification({
              type: 'warning',
              message: 'New Notification',
              duration: 3000,
              onClose: () => {}
            })
          }
        >
          Warning
        </button>
        <button
          className='triggerBtn'
          onClick={() =>
            triggerNotification({
              type: 'info',
              message: 'New Notification',
              duration: 3000,
              onClose: () => {}
            })
          }
        >
          Info
        </button>
        <button
          className='triggerBtn'
          onClick={() =>
            triggerNotification({
              type: 'error',
              message: 'New Notification',
              duration: 3000,
              onClose: () => {}
            })
          }
        >
          Error
        </button>
      </div>
      {NotificationComponent}
    </div>
  );
}

export default App;

# Redux Structure Documentation

## Overview
This Redux setup uses Redux Toolkit with two main slices: `auth` and `ui`.

## Store Structure

```
redux/
├── store.js              # Main Redux store configuration
└── slices/
    ├── authSlice.js      # Authentication state management
    └── uiSlice.js        # UI state management
```

## Auth Slice (`authSlice.js`)

Manages authentication state:

### State
```javascript
{
  user: null,                                    // Current user object
  token: localStorage.getItem('authToken'),     // Auth token
  isAuthenticated: !!localStorage.getItem(...), // Auth status
  loading: false,                                // Loading state
  error: null                                    // Error message
}
```

### Actions
- `loginStart` - Start login process
- `loginSuccess` - Login successful with user and token
- `loginFailure` - Login failed with error
- `logout` - Clear auth data and logout
- `setUser` - Update current user

### Usage Example
```javascript
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/slices/authSlice';

const MyComponent = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector(state => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div>
      {isAuthenticated && <p>Welcome {user?.email}</p>}
    </div>
  );
};
```

## UI Slice (`uiSlice.js`)

Manages UI state:

### State
```javascript
{
  sidebarCollapsed: false,  // Sidebar toggle state
  theme: 'light',           // Current theme
  notifications: []         // Active notifications
}
```

### Actions
- `toggleSidebar` - Toggle sidebar open/closed
- `setSidebarCollapsed` - Set sidebar state
- `setTheme` - Set application theme
- `addNotification` - Add a notification
- `removeNotification` - Remove a notification

### Usage Example
```javascript
import { useDispatch, useSelector } from 'react-redux';
import { toggleSidebar, addNotification } from '../redux/slices/uiSlice';

const MyComponent = () => {
  const dispatch = useDispatch();
  const { sidebarCollapsed } = useSelector(state => state.ui);

  const handleToggle = () => {
    dispatch(toggleSidebar());
  };

  const showNotification = () => {
    dispatch(addNotification({
      id: Date.now(),
      message: 'Success!',
      type: 'success'
    }));
  };

  return (
    <div>
      <button onClick={handleToggle}>
        {sidebarCollapsed ? 'Expand' : 'Collapse'}
      </button>
    </div>
  );
};
```

## Integration Points

### In Components
```javascript
import { useSelector, useDispatch } from 'react-redux';

// Get state
const auth = useSelector(state => state.auth);
const ui = useSelector(state => state.ui);

// Dispatch actions
const dispatch = useDispatch();
dispatch(someAction());
```

### In main.jsx
The Redux Provider is already configured with all slices.

## Common Patterns

### Check Authentication
```javascript
const isAuth = useSelector(state => state.auth.isAuthenticated);
```

### Get Current User
```javascript
const user = useSelector(state => state.auth.user);
```

### Toggle Sidebar
```javascript
const dispatch = useDispatch();
dispatch(toggleSidebar());
```

### Add Notification
```javascript
dispatch(addNotification({
  id: Date.now(),
  message: 'Your message',
  type: 'success' // 'success', 'error', 'warning', 'info'
}));
```

## How to Extend

### Adding a New Slice
1. Create a new file in `redux/slices/newSlice.js`
2. Define initial state and reducers
3. Import in `store.js`
4. Add to `configureStore` reducer object
5. Use in components with `useSelector` and `useDispatch`

### Adding New Actions
```javascript
const newSlice = createSlice({
  name: 'example',
  initialState: {},
  reducers: {
    myAction: (state, action) => {
      // Update state here
    }
  }
});
```

## Notes
- All auth data persists in localStorage
- Redux Toolkit automatically creates action creators from reducers
- Use Redux DevTools browser extension to debug state changes

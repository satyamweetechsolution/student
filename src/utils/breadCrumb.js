import MenuItem from "@/components/sidebar/MenuItems";

export const getBreadcrumbData = (pathname) => {
  // Default to Dashboard for root path
  if (pathname === '/') {
    return [{ label: 'Dashboard', path: '/' }];
  }

  // Special case for add-institute route
  if (pathname === '/add-institute') {
    return [
      { label: 'Institutes', path: '/institutes' },
      { label: 'Add Institute', path: '/add-institute' }
    ];
  }

  // Remove trailing slash and split path
  const paths = pathname.replace(/\/$/, '').split('/').filter(Boolean);
  const breadcrumbs = [];

  // Find matching menu item and build breadcrumb path
  const findMenuItem = (items, currentPath) => {
    for (const item of items) {
      if (item.path === currentPath) {
        return item;
      }
      if (item.submenu) {
        const submenuItem = item.submenu.find(sub => sub.path === currentPath);
        if (submenuItem) {
          return {
            parent: item,
            ...submenuItem
          };
        }
      }
    }
    return null;
  };

  let currentPath = '';
  for (const segment of paths) {
    currentPath += `/${segment}`;
    const menuItem = findMenuItem(MenuItem, currentPath);

    if (menuItem) {
      if (menuItem.parent) {
        // Add parent menu item first if it exists
        breadcrumbs.push({
          label: menuItem.parent.label,
          path: currentPath // Use current path as parent doesn't have its own path
        });
      }
      breadcrumbs.push({
        label: menuItem.label,
        path: menuItem.path
      });
    }
  }

  // If no breadcrumbs were found, return Dashboard
  if (breadcrumbs.length === 0) {
    return [{ label: 'Dashboard', path: '/' }];
  }

  return breadcrumbs;
}; 
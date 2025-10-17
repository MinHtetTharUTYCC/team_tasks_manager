import React, { Suspense } from 'react';
import NotificationsPageServer from './NotificationsPageServer';

async function NotificationsPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <NotificationsPageServer />
        </Suspense>
    );
}
export default NotificationsPage;

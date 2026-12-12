const toItems = (entries) =>
    entries.map(([title, content]) => ({
        id: title.toLowerCase().replace(/\s+/g, '-'),
        title,
        content,
    }));

export const DEMO_ITEMS = toItems([
    [
        'Shipping',
        'Orders ship within two business days. You get a tracking link by email as soon as your package leaves the warehouse.',
    ],
    [
        'Returns',
        'Return anything within 30 days for a full refund. Start a return from your order history and print the prepaid label.',
    ],
    [
        'Warranty',
        'Every product is covered for one year against defects. Contact support with your order number to start a claim.',
    ],
]);

export const DEMO_ITEM_SETS = {
    account: toItems([
        ['Profile', 'Your name, photo and bio, shown to people you work with.'],
        ['Password', 'Change your password or sign out of every other device.'],
        ['Email', 'The address we use for sign-in and account notices.'],
    ]),
    billing: toItems([
        ['Plan', 'You are on the Team plan, billed yearly.'],
        ['Invoices', 'Download past invoices as PDFs for your records.'],
        ['Payment method', 'The card or bank account charged at renewal.'],
    ]),
    privacy: toItems([
        [
            'Data export',
            'Download a copy of everything stored in your account.',
        ],
        ['Cookies', 'Choose which optional cookies this site can use.'],
        ['Data sharing', 'Control what is shared with connected apps.'],
    ]),
    team: toItems([
        ['Members', 'Everyone with access to this workspace.'],
        ['Roles', 'What each role can view, edit and manage.'],
        ['Invitations', 'Pending invites and the links that go with them.'],
    ]),
    notifications: toItems([
        ['Email alerts', 'Which updates arrive in your inbox.'],
        ['Push alerts', 'Which updates appear on your phone.'],
        ['Digest', 'A weekly summary instead of individual alerts.'],
    ]),
    storage: toItems([
        ['Usage', 'How much of your storage is in use, by file type.'],
        ['Retention', 'How long deleted files are kept before removal.'],
        ['Backups', 'When backups run and where they are stored.'],
    ]),
    support: toItems([
        ['Contact us', 'Reach support by chat or email, weekdays 9 to 5.'],
        ['Status', 'Current service status and recent incidents.'],
        ['Guides', 'Step-by-step help for common tasks.'],
    ]),
    addresses: toItems([
        ['Home', '12 Elm Street, Springfield'],
        ['Work', '400 Market Avenue, Suite 9, Springfield'],
        ['Gift', '88 Lake Road, Shelbyville'],
    ]),
    cards: toItems([
        ['Visa', 'Default card for purchases.'],
        ['Mastercard', 'Backup card used if the default fails.'],
        ['Gift balance', 'Store credit applied before any card.'],
    ]),
    integrations: toItems([
        ['Calendar', 'Sync due dates to your calendar.'],
        ['Chat', 'Post updates to a chat channel.'],
        ['Webhooks', 'Send events to your own endpoints.'],
    ]),
    developer: toItems([
        ['API keys', 'Create and revoke keys for scripts and services.'],
        ['Rate limits', 'How many requests each key can make per minute.'],
        ['Changelog', 'Recent changes to the API.'],
    ]),
    projects: toItems([
        ['Website redesign', 'New layout and navigation, due next quarter.'],
        ['Mobile app', 'First release for iOS and Android.'],
        ['Data migration', 'Moving records to the new database.'],
    ]),
};

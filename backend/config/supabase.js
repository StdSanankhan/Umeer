// Mock Supabase Client - Project is using Local JSON storage for now
const createClient = () => ({
    from: () => ({
        select: () => ({ order: () => ({}) }),
        insert: () => ({ select: () => ({}) }),
        update: () => ({ eq: () => ({ select: () => ({}) }) }),
        delete: () => ({ eq: () => ({}) })
    }),
    storage: {
        from: () => ({
            upload: () => ({}),
            getPublicUrl: () => ({ data: {} })
        })
    }
});

const supabase = createClient();
module.exports = supabase;

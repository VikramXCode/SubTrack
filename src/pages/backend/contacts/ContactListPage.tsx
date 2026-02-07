import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useContacts, useDeleteContact } from '@/hooks/useContacts';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable } from '@/components/ui/data-table';
import { SearchInput } from '@/components/ui/search-input';
import { Button } from '@/components/ui/button';
import { Plus, Trash2, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import type { Contact } from '@/types';

export default function ContactListPage() {
  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const navigate = useNavigate();
  const { data: contacts, isLoading } = useContacts();
  const deleteMutation = useDeleteContact();

  const filtered = (contacts || []).filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    (c.email || '').toLowerCase().includes(search.toLowerCase()) ||
    (c.phone || '').toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { key: 'name', header: 'Name', sortable: true, render: (c: Contact) => <span className="font-medium">{c.name}</span> },
    { key: 'email', header: 'Email', render: (c: Contact) => c.email || '-' },
    { key: 'phone', header: 'Phone', render: (c: Contact) => c.phone || '-' },
    { key: 'address', header: 'Address', render: (c: Contact) => c.address || '-' },
  ];

  return (
    <div className="space-y-4">
      <PageHeader
        title="Contacts"
        subtitle={`${filtered.length} contacts`}
        actions={
          <div className="flex items-center gap-2">
            {selectedIds.length > 0 && (
              <Button variant="destructive" size="sm" onClick={() => setShowDeleteDialog(true)}>
                <Trash2 className="h-4 w-4 mr-1" /> Delete ({selectedIds.length})
              </Button>
            )}
            <Button size="sm" asChild><Link to="/backend/contacts/new"><Plus className="h-4 w-4 mr-1" />New Contact</Link></Button>
          </div>
        }
      >
        <SearchInput value={search} onChange={setSearch} placeholder="Search contacts..." />
      </PageHeader>

      {isLoading ? (
        <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
      ) : (
        <DataTable
          columns={columns}
          data={filtered}
          keyExtractor={(c) => String(c.id)}
          onRowClick={(c) => navigate(`/backend/contacts/${c.id}`)}
          selectable
          selectedIds={selectedIds}
          onSelectionChange={setSelectedIds}
          emptyMessage="No contacts found"
        />
      )}

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Permanently delete {selectedIds.length} contact(s)?</AlertDialogTitle>
            <AlertDialogDescription>
              This action <strong>cannot be undone</strong>. Contacts used in subscriptions cannot be deleted.
              <br /><br />
              You must delete related subscriptions first, or keep the contact for record-keeping purposes.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => {
              selectedIds.forEach(id => deleteMutation.mutate(Number(id)));
              setSelectedIds([]);
              setShowDeleteDialog(false);
            }} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete Permanently
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

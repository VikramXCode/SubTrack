import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useContact, useCreateContact, useUpdateContact } from '@/hooks/useContacts';
import { PageHeader } from '@/components/ui/page-header';
import { FormSection } from '@/components/ui/form-section';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { contactSchema } from '@/lib/validations';
import { FormPageSkeleton } from '@/components/ui/loading-skeletons';

export default function ContactFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = id === 'new';
  const contactId = isNew ? undefined : Number(id);

  const { data: existing, isLoading } = useContact(contactId);
  const createMutation = useCreateContact();
  const updateMutation = useUpdateContact();

  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (existing) {
      setForm({ name: existing.name, email: existing.email || '', phone: existing.phone || '', address: existing.address || '' });
    }
  }, [existing]);

  const handleSave = async () => {
    setErrors({});
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach(err => {
        fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      toast.error('Please fix validation errors');
      return;
    }
    try {
      if (isNew) {
        await createMutation.mutateAsync(form);
        toast.success('Contact created');
      } else {
        await updateMutation.mutateAsync({ id: contactId!, data: form });
        toast.success('Contact updated');
      }
      navigate('/backend/contacts');
    } catch {}
  };

  if (isLoading && !isNew) {
    return <FormPageSkeleton />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={isNew ? 'New Contact' : form.name || 'Contact'}
        backLink="/backend/contacts"
        actions={
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => navigate('/backend/contacts')}>Discard</Button>
            <Button onClick={handleSave} disabled={createMutation.isPending || updateMutation.isPending}>
              {(createMutation.isPending || updateMutation.isPending) && <Loader2 className="h-4 w-4 mr-1 animate-spin" />}
              Save
            </Button>
          </div>
        }
      />

      <FormSection title="Contact Information">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Name *</Label>
            <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Full name" className={errors.name ? 'border-destructive' : ''} />
            {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="email@example.com" className={errors.email ? 'border-destructive' : ''} />
            {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
          </div>
          <div className="space-y-2">
            <Label>Phone</Label>
            <Input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+1 (555) 000-0000" />
          </div>
          <div className="space-y-2">
            <Label>Address</Label>
            <Input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} placeholder="Address" />
          </div>
        </div>
      </FormSection>
    </div>
  );
}

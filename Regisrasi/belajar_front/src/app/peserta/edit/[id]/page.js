import { getById } from '../../../../lib/api';
import PesertaForm from '../../../../componens/pesertaForm';

export default async function EditPesertaPage({ params }) {
const { id } = await params;
const data = await getById(id); // <--- Gunakan 'id' yang sudah di-await tadi

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Edit Peserta</h2>
        <p className="text-sm text-slate-600">
          Ubah data peserta yang sudah ada.
        </p>
      </div>

      <PesertaForm initialData={data} isEdit={true} />
    </section>
  );
}
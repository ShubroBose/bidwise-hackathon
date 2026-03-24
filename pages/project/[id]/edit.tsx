import { useRouter } from 'next/router';
import Link from 'next/link';

export default function EditProject() {
  const router = useRouter();
  const { id } = router.query;

  if (!id) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">⏳</div>
          <p className="text-gray-600">Loading project...</p>
        </div>
      </div>
    );
  }

  // Redirect to enhanced edit page
  if (typeof window !== 'undefined') {
    router.push(`/project/${id}/edit-enhanced`);
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <p className="text-gray-600">Redirecting...</p>
      </div>
    </div>
  );
}

// src/features/gestion/pages/UsersPage.tsx
import { useState } from 'react';
import { Users, UserPlus, Loader2, AlertCircle, Search, Filter, Download, MoreVertical } from 'lucide-react';
import { useUsers } from '../hooks/useUsers';
import { UsersTable } from '../components/UserTable';
import { UserDetailModal } from '../components/UserDetailModal';
import { CreateUserModal } from '../components/CreateUserModal';
import { EditRoleModal } from '../components/EditRoleModal';
import type { Usuario, UserRole } from '../types';

export const UsersPage = () => {
  const { users, isLoading, error, fetchUsers } = useUsers();

  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const [selectedUserForRole, setSelectedUserForRole] = useState<Usuario | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditRoleModalOpen, setIsEditRoleModalOpen] = useState(false);
  
  // Filtros
  const [activeTab, setActiveTab] = useState<'todos' | UserRole>('todos');
  const [searchQuery, setSearchQuery] = useState('');

  // Filtrar usuarios
  const filteredUsers = users.filter(user => {
    const matchesTab = activeTab === 'todos' || user.rol === activeTab;
    const matchesSearch = 
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.id.toString().includes(searchQuery);
    
    return matchesTab && matchesSearch;
  });

  // Contadores para cada rol
  const roleCounts = {
    todos: users.length,
    superadmin: users.filter(u => u.rol === 'superadmin').length,
    admin: users.filter(u => u.rol === 'admin').length,
    cliente: users.filter(u => u.rol === 'cliente').length,
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-gray-900 animate-spin mx-auto mb-3" />
          <p className="text-gray-600 text-sm">Cargando usuarios...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="bg-white border border-gray-300 text-gray-700 px-6 py-4 rounded-lg shadow-sm flex items-center gap-3 max-w-md">
          <div className="p-2 bg-red-50 rounded-lg">
            <AlertCircle className="w-5 h-5 text-red-600" />
          </div>
          <div>
            <h3 className="font-semibold mb-1">Error al cargar</h3>
            <p className="text-sm">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-[1800px] mx-auto px-6 py-8">
        {/* Header Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Gestión de Usuarios</h1>
                <p className="text-gray-500 text-sm mt-0.5">
                  Administra permisos y roles del sistema
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Exportar</span>
              </button>
              
              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2.5 rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium shadow-sm"
              >
                <UserPlus className="w-4 h-4" />
                <span>Nuevo Usuario</span>
              </button>
            </div>
          </div>

          {/* Folder Tabs Navigation */}
          <div className="relative">
            <div className="flex gap-1 border-b border-gray-200">
              {/* Tab: Todos */}
              <button
                onClick={() => setActiveTab('todos')}
                className={`
                  relative px-6 py-3 text-sm font-medium rounded-t-lg transition-all
                  ${activeTab === 'todos'
                    ? 'bg-white text-gray-900 shadow-[0_-2px_8px_rgba(0,0,0,0.05)]'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900'
                  }
                `}
                style={activeTab === 'todos' ? {
                  borderBottom: '2px solid white',
                  marginBottom: '-2px'
                } : {}}
              >
                <div className="flex items-center gap-2">
                  <span>Todos</span>
                  <span className={`
                    px-2 py-0.5 text-xs rounded-full font-semibold
                    ${activeTab === 'todos' 
                      ? 'bg-gray-900 text-white' 
                      : 'bg-gray-300 text-gray-700'
                    }
                  `}>
                    {roleCounts.todos}
                  </span>
                </div>
              </button>

              {/* Tab: Superadmin */}
              <button
                onClick={() => setActiveTab('superadmin')}
                className={`
                  relative px-6 py-3 text-sm font-medium rounded-t-lg transition-all
                  ${activeTab === 'superadmin'
                    ? 'bg-white text-gray-900 shadow-[0_-2px_8px_rgba(0,0,0,0.05)]'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900'
                  }
                `}
                style={activeTab === 'superadmin' ? {
                  borderBottom: '2px solid white',
                  marginBottom: '-2px'
                } : {}}
              >
                <div className="flex items-center gap-2">
                  <span>Superadmin</span>
                  <span className={`
                    px-2 py-0.5 text-xs rounded-full font-semibold
                    ${activeTab === 'superadmin' 
                      ? 'bg-purple-600 text-white' 
                      : 'bg-gray-300 text-gray-700'
                    }
                  `}>
                    {roleCounts.superadmin}
                  </span>
                </div>
              </button>

              {/* Tab: Admin */}
              <button
                onClick={() => setActiveTab('admin')}
                className={`
                  relative px-6 py-3 text-sm font-medium rounded-t-lg transition-all
                  ${activeTab === 'admin'
                    ? 'bg-white text-gray-900 shadow-[0_-2px_8px_rgba(0,0,0,0.05)]'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900'
                  }
                `}
                style={activeTab === 'admin' ? {
                  borderBottom: '2px solid white',
                  marginBottom: '-2px'
                } : {}}
              >
                <div className="flex items-center gap-2">
                  <span>Administradores</span>
                  <span className={`
                    px-2 py-0.5 text-xs rounded-full font-semibold
                    ${activeTab === 'admin' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-300 text-gray-700'
                    }
                  `}>
                    {roleCounts.admin}
                  </span>
                </div>
              </button>

              {/* Tab: Clientes */}
              <button
                onClick={() => setActiveTab('cliente')}
                className={`
                  relative px-6 py-3 text-sm font-medium rounded-t-lg transition-all
                  ${activeTab === 'cliente'
                    ? 'bg-white text-gray-900 shadow-[0_-2px_8px_rgba(0,0,0,0.05)]'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900'
                  }
                `}
                style={activeTab === 'cliente' ? {
                  borderBottom: '2px solid white',
                  marginBottom: '-2px'
                } : {}}
              >
                <div className="flex items-center gap-2">
                  <span>Clientes</span>
                  <span className={`
                    px-2 py-0.5 text-xs rounded-full font-semibold
                    ${activeTab === 'cliente' 
                      ? 'bg-green-600 text-white' 
                      : 'bg-gray-300 text-gray-700'
                    }
                  `}>
                    {roleCounts.cliente}
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Content Card with Toolbar */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          {/* Toolbar dentro del card */}
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-1 max-w-md">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Buscar por nombre, email o ID..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                  />
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="text-sm text-gray-600 bg-white px-3 py-2 rounded-lg border border-gray-200">
                  <span className="font-semibold text-gray-900">{filteredUsers.length}</span>
                  <span className="text-gray-500"> / {users.length} usuarios</span>
                </div>
                
                <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                  <Filter className="w-4 h-4" />
                </button>
                
                <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Tabla */}
          <UsersTable
            users={filteredUsers}
            onViewDetail={(id) => {setSelectedUserId(id); setIsDetailModalOpen(true);}}
            onEditRole={(user) => {setSelectedUserForRole(user); setIsEditRoleModalOpen(true);}}
          />
        </div>

        {/* Footer info */}
        <div className="mt-4 text-center text-sm text-gray-500">
          Última actualización: {new Date().toLocaleDateString('es-MX', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
        </div>

        {/* Modales */}
        <UserDetailModal 
          isOpen={isDetailModalOpen} 
          onClose={() => {setIsDetailModalOpen(false); setSelectedUserId(null);}} 
          userId={selectedUserId} 
        />
        <CreateUserModal 
          isOpen={isCreateModalOpen} 
          onClose={() => setIsCreateModalOpen(false)} 
          onSuccess={fetchUsers} 
        />
        <EditRoleModal 
          isOpen={isEditRoleModalOpen} 
          onClose={() => {setIsEditRoleModalOpen(false); setSelectedUserForRole(null);}} 
          user={selectedUserForRole} 
          onSuccess={fetchUsers} 
        />
      </div>
    </div>
  );
};
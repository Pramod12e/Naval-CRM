import { createContext, useContext, useState } from 'react';

const ClientContext = createContext(null);

export function ClientProvider({ children }) {
  const [clients, setClients] = useState([]);

  const getClientById = (id) => {
    return clients.find((client) => client.id === id);
  };

  const getClientBySourceLead = (sourceLeadId) => {
    return clients.find((client) => client.sourceLeadId === sourceLeadId);
  };

  const createClientFromLead = (lead) => {
    const newClient = {
      id: `client-${Date.now()}`,
      sourceLeadId: lead.id,

      company: lead.company,
      contactPerson: lead.contactPerson,
      email: lead.email,
      phone: lead.phone,
      requiredService: lead.requiredService,
      requirementSummary: lead.requirementSummary,
      expectedRevenue: lead.expectedRevenue,
      startingDate: lead.startingDate,
      assignedPerson: lead.assignedPerson,
      attachment: lead.attachment,
      activities: [
        {
          text: 'Client created from won lead',
          date: new Date().toLocaleDateString(),
        },
      ],
      auditHistory: [
        {
          action: 'Client created automatically',
          user: 'System',
          date: new Date().toLocaleString(),
        },
      ],

      clientStatus: 'Active',
      actualContractValue: lead.expectedRevenue,
      projectStatus: 'Not Started',
      clientStartDate: lead.startingDate,
      clientNotes: '',
      deliveryTeam: 'Not Assigned',
      completionDate: '',
    };

    setClients((currentClients) => {
      const alreadyExists = currentClients.find(
        (client) => client.sourceLeadId === lead.id
      );

      return alreadyExists
        ? currentClients
        : [...currentClients, newClient];
    });

    return newClient;
  };

  const updateClient = (id, updates) => {
    setClients((currentClients) =>
      currentClients.map((client) =>
        client.id === id
          ? { ...client, ...updates }
          : client
      )
    );
  };

  const archiveClient = (id) => {
    setClients((currentClients) =>
      currentClients.filter((client) => client.id !== id)
    );
  };

  return (
    <ClientContext.Provider
      value={{
        clients,
        getClientById,
        getClientBySourceLead,
        createClientFromLead,
        updateClient,
        archiveClient,
      }}
    >
      {children}
    </ClientContext.Provider>
  );
}

export function useClients() {
  const context = useContext(ClientContext);

  if (!context) {
    throw new Error('useClients must be used inside ClientProvider');
  }

  return context;
}

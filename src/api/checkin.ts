import api from './auth';

// Níveis de estresse aceitos pelo backend
export type NivelDeEstresse = 'BAIXO' | 'LEVE' | 'MEDIO' | 'ALTO' | 'MUITO_ALTO';

export interface CheckinData {
  id: number;
  userId: number;
  dataHora: string;
  nivelEmocional: NivelDeEstresse;
}

export interface CreateCheckinDTO {
  userId: number;
  dataHora: string;
  nivelEmocional: NivelDeEstresse;
}

//Criar novo check-in
export const createCheckin = async (data: CreateCheckinDTO): Promise<CheckinData> => {
  const response = await api.post('/checkin-emocional', data);
  return response.data;
};

//Obter check-ins por usuário
export const getCheckinsByUser = async (userId: number): Promise<CheckinData[]> => {
  const response = await api.get(`/checkin-emocional/usuario/${userId}`);
  return Array.isArray(response.data) ? response.data : [];
};

//Deletar check-in
export const deleteCheckin = async (id: number): Promise<boolean> => {
  await api.delete(`/checkin-emocional/${id}`);
  return true;
};

//Obter estatisticas
export const getCheckinStats = async (userId: number) => {
  const checkins = await getCheckinsByUser(userId);
  
  return {
    total: checkins.length,
    hoje: checkins.filter(c => {
      const today = new Date().toISOString().split('T')[0];
      const checkinDate = new Date(c.dataHora).toISOString().split('T')[0];
      return checkinDate === today;
    }).length,
    ultimaSemana: checkins.filter(c => {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return new Date(c.dataHora) >= weekAgo;
    }).length,
  };
};

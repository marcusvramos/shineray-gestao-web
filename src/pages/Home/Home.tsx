import { useState } from 'react';
import Layout from '@/components/Layout';
import { InfoCard } from '@/components/InfoCard';
import { ServiceTag } from '@/components/ServiceTag';
import { MarkerIcon } from '@/components/icons';
import { EditBasicInfoModal } from './components/EditBasicInfoModal';
import { EditServicesModal } from './components/EditServicesModal';
import { EditScheduleModal } from './components/EditScheduleModal';
import dealershipPhoto from '@/assets/dealership-photo.jpg';
import '@/styles/home-cards.css';
import './Home.css';

interface BasicInfo {
  address: string;
  phone: string;
  responsible: string;
  cnpj: string;
  socialMedia: string[];
}

interface Schedule {
  weekdays: string;
  saturday: string;
  sunday: string;
  holidays: string;
}

export default function Home() {
  const [basicInfo, setBasicInfo] = useState<BasicInfo>({
    address: 'Av. Principal, 1000',
    phone: '(11) 99999-9999',
    responsible: 'Renato',
    cnpj: '0000.000.0000-00000',
    socialMedia: ['@Shineray_SP', '@Shineray_SP', 'Renato'],
  });

  const [services, setServices] = useState<string[]>([
    'Test Drive',
    'Visita',
    'Revisão Periódica',
    'Compra e Venda',
    'Assistência Técnica',
  ]);

  const [schedule, setSchedule] = useState<Schedule>({
    weekdays: '08:00 - 20:00',
    saturday: '08:00 - 20:00',
    sunday: '08:00 - 20:00',
    holidays: '08:00 - 20:00',
  });

  const [isBasicInfoModalOpen, setIsBasicInfoModalOpen] = useState(false);
  const [isServicesModalOpen, setIsServicesModalOpen] = useState(false);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);

  return (
    <Layout>
      <div className="page-container">
        <h1 className="page-title">Shineray Electric Campo Grande</h1>

        <div className="home__grid">
          <InfoCard title="Informações Básicas" onEdit={() => setIsBasicInfoModalOpen(true)}>
            <div className="home-card__section">
              <div className="home-card__info-item">
                <span className="home-card__info-label">Endereço:</span>
                <span className="home-card__info-value">{basicInfo.address}</span>
              </div>
              <div className="home-card__info-item">
                <span className="home-card__info-label">Telefone:</span>
                <span className="home-card__info-value">{basicInfo.phone}</span>
              </div>
              <div className="home-card__info-item">
                <span className="home-card__info-label">Responsável:</span>
                <span className="home-card__info-value">{basicInfo.responsible}</span>
              </div>
              <div className="home-card__info-item">
                <span className="home-card__info-label">CNPJ:</span>
                <span className="home-card__info-value">{basicInfo.cnpj}</span>
              </div>
            </div>

            <div className="home-card__section">
              <h3 className="home-card__title home-card__subtitle">Redes Sociais</h3>
              <ul className="home-card__social-list">
                {basicInfo.socialMedia.map((social, index) => (
                  <li key={index} className="home-card__social-item">
                    <MarkerIcon size={18} />
                    {social}
                  </li>
                ))}
              </ul>
            </div>
          </InfoCard>

          <InfoCard title="Foto da conessionária" className="home__photo-card">
            <img
              src={dealershipPhoto}
              alt="Foto da concessionária Shineray"
              className="home-card__photo"
            />
          </InfoCard>

          <InfoCard
            title="Serviços"
            onEdit={() => setIsServicesModalOpen(true)}
            className="home__services-card"
          >
            <div className="home-card__services-grid">
              {services.map((service, index) => (
                <ServiceTag key={index} label={service} />
              ))}
            </div>
          </InfoCard>

          <InfoCard title="Horário de Funcionamento" onEdit={() => setIsScheduleModalOpen(true)}>
            <ul className="home-card__schedule-list">
              <li className="home-card__schedule-item">
                <span className="home-card__schedule-day">Segunda à sexta</span>
                <span className="home-card__schedule-time">{schedule.weekdays}</span>
              </li>
              <li className="home-card__schedule-item">
                <span className="home-card__schedule-day">Sábado</span>
                <span className="home-card__schedule-time">{schedule.saturday}</span>
              </li>
              <li className="home-card__schedule-item">
                <span className="home-card__schedule-day">Domingo</span>
                <span className="home-card__schedule-time">{schedule.sunday}</span>
              </li>
              <li className="home-card__schedule-item">
                <span className="home-card__schedule-day">Feriados</span>
                <span className="home-card__schedule-time">{schedule.holidays}</span>
              </li>
            </ul>
          </InfoCard>
        </div>

        <EditBasicInfoModal
          isOpen={isBasicInfoModalOpen}
          onClose={() => setIsBasicInfoModalOpen(false)}
          basicInfo={basicInfo}
          onSave={setBasicInfo}
        />

        <EditServicesModal
          isOpen={isServicesModalOpen}
          onClose={() => setIsServicesModalOpen(false)}
          services={services}
          onSave={setServices}
        />

        <EditScheduleModal
          isOpen={isScheduleModalOpen}
          onClose={() => setIsScheduleModalOpen(false)}
          schedule={schedule}
          onSave={setSchedule}
        />
      </div>
    </Layout>
  );
}

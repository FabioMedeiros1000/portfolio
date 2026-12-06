import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { CardProps } from '../Card'
import Section from '../Section'

import logos from '../../utils/logos'

import { GlobalContainer, TitleGlobal } from '../../styles'
import { ModalHandles } from '../Modal'
import ModalProject, { ModalProps } from '../ModalProject'
import ProjectsList from '../ProjectsList'

const ProjectsSection = () => {
  const { t } = useTranslation()

  const items: Omit<CardProps, 'index'>[] = [
    {
      titleCard: t('projects.itemsCard.pythonChatbot.titleCard'),
      text: t('projects.itemsCard.pythonChatbot.text')
    },
    {
      titleCard: t('projects.itemsCard.docChat.titleCard'),
      text: t('projects.itemsCard.docChat.text')
    },
    {
      titleCard: t('projects.itemsCard.codeConnect.titleCard'),
      text: t('projects.itemsCard.codeConnect.text')
    }
  ]

  const modalItems: ModalProps[] = [
    {
      titleCard: t('projects.itemsCard.pythonChatbot.titleCard'),
      text: t('projects.itemsCard.pythonChatbot.text'),
      stacks: [
        logos.python,
        logos.fastapi,
        logos.langchain,
        logos.postgresql,
        logos.react,
        logos.typescript
      ],
      links: {
        frontend:
          'https://github.com/FabioMedeiros1000/chatbot-python-frontend',
        backend: 'https://github.com/FabioMedeiros1000/chatbot-python-backend',
        demo: 'https://chatbot-python-frontend.vercel.app/'
      }
    },
    {
      titleCard: t('projects.itemsCard.docChat.titleCard'),
      text: t('projects.itemsCard.docChat.text'),
      stacks: [
        logos.python,
        logos.fastapi,
        logos.react,
        logos.typescript,
        logos.docker
      ],
      links: {
        frontend: 'https://github.com/FabioMedeiros1000/doc-chat-ai',
        backend: 'https://github.com/FabioMedeiros1000/doc-chat-ai-backend'
      }
    },
    {
      titleCard: t('projects.itemsCard.codeConnect.titleCard'),
      text: t('projects.itemsCard.codeConnect.text'),
      stacks: [logos.javascript, logos.react, logos.postgresql, logos.docker],
      links: {
        github:
          'https://github.com/FabioMedeiros1000/code-connect-next/tree/main',
        demo: 'https://code-connect-next-theta.vercel.app/'
      }
    }
  ]

  const [modalState, setModalState] = useState<ModalProps>()

  const modalRef = useRef<ModalHandles>(null)

  function trimText(text: string, maxLength = 175) {
    return text.slice(0, maxLength - 3) + '...'
  }

  function handleCardClick(itemTitle: string) {
    const modalItem = modalItems.find(
      (modalItem) => modalItem.titleCard === itemTitle
    )
    if (modalItem) {
      setModalState(modalItem)
    }
  }

  useEffect(() => {
    if (modalState) {
      modalRef.current?.openModal()
    }
  }, [modalState])

  return (
    <Section id="projects">
      <>
        <GlobalContainer>
          <TitleGlobal>{t('projects.title')}</TitleGlobal>
          <ProjectsList
            items={items}
            trimText={trimText}
            handleCardClick={handleCardClick}
          />
        </GlobalContainer>
        {modalState && <ModalProject ref={modalRef} {...modalState} />}
      </>
    </Section>
  )
}

export default ProjectsSection

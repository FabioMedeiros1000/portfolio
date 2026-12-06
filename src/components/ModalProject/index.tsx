import { forwardRef, useImperativeHandle, useRef } from 'react'
import { useTranslation } from 'react-i18next'

import Button from '../Button'
import Modal, { ModalHandles } from '../Modal'

import { Container, Links, Skills } from './styles'
import SkillGroup from '../SkillGroup'

export type ModalProps = {
  titleCard: string
  text: string
  stacks: string[]
  links: { demo?: string } & (
    | { github: string }
    | { frontend: string; backend: string }
  )
}

const ModalProject = forwardRef<ModalHandles, ModalProps>(
  ({ titleCard, text, stacks, links }, ref) => {
    const modalRef = useRef<ModalHandles>(null)
    const { t } = useTranslation()

    function openModal() {
      modalRef.current?.openModal()
    }

    function closeModal() {
      modalRef.current?.closeModal()
    }

    useImperativeHandle(ref, () => ({
      openModal,
      closeModal
    }))

    const repositories =
      'github' in links
        ? [{ label: t('modalProject.button.github'), url: links.github }]
        : [
            { label: t('modalProject.button.frontend'), url: links.frontend },
            { label: t('modalProject.button.backend'), url: links.backend }
          ]

    return (
      <Modal ref={modalRef} titleModal={titleCard}>
        <Container>
          <p>{text}</p>
          <h3>{t('modalProject.links')}</h3>
          <Links>
            {links.demo && (
              <a href={links.demo} target="_blank" tabIndex={-1}>
                <Button variant="primary">
                  {t('modalProject.button.demo')}
                </Button>
              </a>
            )}
            {repositories.map(({ label, url }) => (
              <a key={url} href={url} target="_blank" tabIndex={-1}>
                <Button variant="secondary">{label}</Button>
              </a>
            ))}
          </Links>
          <Skills>
            {stacks.map((stack, index) => (
              <SkillGroup key={index} logo={stack} variant="icon" />
            ))}
          </Skills>
        </Container>
      </Modal>
    )
  }
)

export default ModalProject

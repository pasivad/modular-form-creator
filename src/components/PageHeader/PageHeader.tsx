import type { PageHeaderProps } from './PageHeader.types'
import { Actions, Subtitle, Text, Title, TitleRow, Wrap } from './PageHeader.styles'

function PageHeader({ title, subtitle, actions, meta }: PageHeaderProps) {
  return (
    <Wrap>
      <Text>
        <TitleRow>
          <Title>{title}</Title>
          {meta}
        </TitleRow>
        {subtitle && <Subtitle>{subtitle}</Subtitle>}
      </Text>
      {actions && <Actions>{actions}</Actions>}
    </Wrap>
  )
}

export default PageHeader


import { useState } from 'react'
import Button from './components/Button'
import Badge from './components/Badge'
import Input from './components/Input'
import Card from './components/Card'
import Alert from './components/Alert'

export default function App() {
  const [nome, setNome] = useState('')
  const [enviado, setEnviado] = useState(false)

  const erro = enviado && nome.trim() === '' ? 'O nome é obrigatório' : ''

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Design System com Tailwind
        </h1>

        <Card title="Buttons" description="Variações via prop variant">
          <div className="flex gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
            <Button disabled>Desabilitado</Button>
          </div>
        </Card>

        <Card title="Badges">
          <div className="flex gap-2">
            <Badge>Default</Badge>
            <Badge variant="info">Info</Badge>
            <Badge variant="success">Sucesso</Badge>
            <Badge variant="danger">Erro</Badge>
          </div>
        </Card>

        <Card title="Input com validação">
          <div className="space-y-3">
            <Input
              label="Nome"
              placeholder="Digite seu nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              error={erro}
            />
            <Button onClick={() => setEnviado(true)}>Enviar</Button>
          </div>
        </Card>

        <Card title="Alerts">
          <div className="space-y-3">
            <Alert variant="success">Operação realizada com sucesso!</Alert>
            <Alert variant="error">Ocorreu um erro ao salvar.</Alert>
            <Alert variant="warning">Atenção: verifique os dados.</Alert>
          </div>
        </Card>
      </div>
    </div>
  )
}
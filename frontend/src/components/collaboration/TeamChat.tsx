import { zodResolver } from '@hookform/resolvers/zod'
import SendIcon from '@mui/icons-material/Send'
import { Avatar, Box, Card, CardContent, IconButton, Stack, TextField, Typography } from '@mui/material'
import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import type { ChatMessage, TeamMember } from '@/types'
import { formatRelativeDate } from '@/utils/formatters'
import { mockUser } from '@/utils/mockData'

const schema = z.object({
  message: z.string().min(2, 'Add a bit more detail').max(280),
})

type FormValues = z.infer<typeof schema>

const currentMember: TeamMember = {
  id: mockUser.id,
  name: mockUser.name,
  role: mockUser.role,
  avatar: mockUser.avatar,
  availability: 'online',
}

const initialMessages: ChatMessage[] = [
  {
    id: 'chat-1',
    message: 'Reminder: analytics review tomorrow 10:00am',
    createdAt: new Date().toISOString(),
    author: currentMember,
  },
]

export const TeamChat = () => {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { message: '' } })

  const ordered = useMemo(() => [...messages].sort((a, b) => a.createdAt.localeCompare(b.createdAt)), [messages])

  const onSubmit = handleSubmit(async ({ message }) => {
    await new Promise((resolve) => setTimeout(resolve, 200))
    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID?.() ?? `chat-${Date.now()}`,
        message,
        createdAt: new Date().toISOString(),
        author: currentMember,
      },
    ])
    reset()
  })

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <Typography variant="h6" mb={2}>
          Team collaboration
        </Typography>
        <Box flex={1} overflow="auto" mb={2}>
          <Stack spacing={2}>
            {ordered.map((message) => (
              <Stack direction="row" spacing={2} key={message.id} alignItems="flex-start">
                <Avatar src={message.author.avatar} alt={message.author.name} />
                <Box>
                  <Typography variant="subtitle2">{message.author.name}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {formatRelativeDate(message.createdAt)}
                  </Typography>
                  <Typography mt={0.5}>{message.message}</Typography>
                </Box>
              </Stack>
            ))}
          </Stack>
        </Box>
        <form onSubmit={onSubmit}>
          <Stack direction="row" spacing={1}>
            <TextField
              fullWidth
              placeholder="Share updates with the team"
              {...register('message')}
              error={Boolean(errors.message)}
              helperText={errors.message?.message}
            />
            <IconButton color="primary" type="submit" disabled={isSubmitting}>
              <SendIcon />
            </IconButton>
          </Stack>
        </form>
      </CardContent>
    </Card>
  )
}

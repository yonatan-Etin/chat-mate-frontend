import { Avatar, Group, Paper, Stack, Text } from "@mantine/core";
import { IconUserFilled } from "@tabler/icons-react";
import { messageRole, type ChatMessageType } from "@/modules/chat/types/chatTypes";
import { formatTime } from "@/modules/chat/utils/chatUtils";
import robotAvatar from "@/assets/smallBot.png";

interface MessageBubbleProps {
	message: ChatMessageType;
}

const MessageBubble = ({ message }: MessageBubbleProps) => {
	const isUser = (message.role === messageRole.user);

	return (
		<Group
			w="100%"
			wrap="nowrap"
			align="flex-start"
			justify={isUser ? "flex-end" : "flex-start"}
		>
			{!isUser && <Avatar src={robotAvatar} alt="ChatMate" size={44} radius="xl" bg="var(--color-primary-soft)" />}
			<Paper
				maw="75%"
				p="md"
				radius="xl"
				bg={isUser ? "var(--color-message-user)" : "var(--color-message-assistant)"}
			>
				<Stack gap={4}>
					<Text dir="rtl" ta="right" c="var(--color-ink)" className="chatMessageContent">
						{message.content}
					</Text>

					<Text dir="ltr" ta={isUser ? "right" : "left"} size="xs" c="var(--color-muted)">
						{formatTime(message.createdAt)}
					</Text>
				</Stack>
			</Paper>
			
			{isUser && (
				<Avatar size={44} radius="xl" bg="var(--color-primary-soft)" c="var(--color-primary)">
					<IconUserFilled size={22} />
				</Avatar>
			)}
		</Group>
	);
};

export default MessageBubble;

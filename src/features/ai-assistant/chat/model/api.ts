import { transport } from "@/shared/transport";
import type { MutationMethod } from "@/shared/types";
import type {
    CreateSessionDto,
    CreateSessionResponse,
    SendSessionMessageDto,
    SessionCommandDto,
} from "./types";

export const createSesionMutation: MutationMethod<
    CreateSessionDto,
    CreateSessionResponse
> = (payload) => transport.post("/ai-assistant/sessions", payload);

export const sendMessageQuery: MutationMethod<
    SendSessionMessageDto,
    unknown
> = (payload) =>
    transport({
        method: "get",
        url: `/ai-assistant/stream/${payload.session_id}`,
        responseType: "stream",
    });

export const sessionCommandMutation: MutationMethod<SessionCommandDto, void> = (payload) =>
    transport.post(`/sessions/${payload.sessionId}/command`, {
        cmd: payload.cmd,
    });

import { useState } from "react";
import { StickToBottom, useStickToBottomContext } from "../src/StickToBottom";
import { useFakeMessages } from "./useFakeMessages";

function ScrollToBottom() {
  const { isAtBottom, scrollToBottom } = useStickToBottomContext();

  return (
    !isAtBottom && (
      <button
        className="absolute i-ph-arrow-circle-down-fill text-4xl rounded-lg left-[50%] translate-x-[-50%] bottom-0"
        onClick={() => scrollToBottom()}
      />
    )
  );
}

function MessagesContent({ messages }: { messages: React.ReactNode[][] }) {
  const { stopScroll } = useStickToBottomContext();

  return (
    <>
      <div className="relative w-full flex flex-col overflow-hidden">
        <StickToBottom.Content className="flex flex-col gap-4 p-6">
          {[...Array(10)].map((_, i) => (
            <Message key={i}>
              <h1>This is a test</h1>
              more testing text...
            </Message>
          ))}

          {messages.map((message, i) => (
            <Message key={i}>{message}</Message>
          ))}
        </StickToBottom.Content>
        <ScrollToBottom />
      </div>

      <div className="flex justify-center pt-4">
        <button
          className="rounded bg-slate-600 text-white px-4 py-2"
          onClick={() => stopScroll()}
        >
          Stop Scroll
        </button>
      </div>
    </>
  );
}

function Messages({
  animation,
  speed,
  disabled,
}: {
  animation: ScrollBehavior;
  speed: number;
  disabled: boolean;
}) {
  const messages = useFakeMessages(speed);

  return (
    <div className="prose flex flex-col gap-2 w-full overflow-hidden">
      <h2 className="flex justify-center">{animation}:</h2>

      <StickToBottom
        className="h-[50vh] flex flex-col"
        resize={animation}
        initial={animation === "instant" ? "instant" : { mass: 10 }}
        disabled={disabled}
      >
        <MessagesContent messages={messages} />
      </StickToBottom>
    </div>
  );
}

export function Demo() {
  const [speed, setSpeed] = useState(0.2);
  const [disabled, setDisabled] = useState(false);

  return (
    <div className="flex flex-col gap-10 p-10 items-center w-full">
      <input
        className="w-full max-w-screen-lg"
        type="range"
        value={speed}
        onChange={(e) => setSpeed(+e.target.value)}
        min={0}
        max={1}
        step={0.01}
      ></input>

      <button
        className="rounded bg-slate-600 text-white px-4 py-2"
        onClick={() => setDisabled((prev) => !prev)}
      >
        {disabled ? "Enable" : "Disable"}
      </button>

      <div className="flex gap-6 w-full max-w-screen-lg">
        <Messages speed={speed} animation="smooth" disabled={disabled} />
        <Messages speed={speed} animation="instant" disabled={disabled} />
      </div>
    </div>
  );
}

function Message({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-gray-100 rounded-lg p-4 shadow-md break-words">
      {children}
    </div>
  );
}

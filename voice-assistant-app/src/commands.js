const commands = [
  {
    name: 'create a new task',
    match: (text) => text.toLowerCase().startsWith('create a new task:'),
    execute: (text, { setTasks }) => {
      const task = text.substring(18).trim();
      setTasks((tasks) => [...tasks, task]);
      return `Task "${task}" created.`;
    },
  },
  {
    name: 'list tasks',
    match: (text) => text.toLowerCase() === 'list tasks',
    execute: (text, { tasks }) => {
      return `Here are your tasks: ${tasks.join(', ')}`;
    },
  },
  {
    name: 'generate code',
    match: (text) => text.toLowerCase().startsWith('generate code:'),
    execute: (text) => {
      const codeRequest = text.substring(14).trim();
      const snippets = {
        javascript: 'console.log("Hello, World!");',
        python: 'print("Hello, World!")',
        java: 'public class HelloWorld {\n  public static void main(String[] args) {\n    System.out.println("Hello, World!");\n  }\n}',
      };
      const language = Object.keys(snippets).find((lang) => codeRequest.toLowerCase().includes(lang));
      const snippet = language ? snippets[language] : 'console.log("Hello, World!");';
      return `Here is a code snippet for "${codeRequest}":\n\n\`\`\`${language || 'javascript'}\n${snippet}\n\`\`\``;
    },
  },
  {
    name: 'apk modification',
    match: (text) => text.toLowerCase().startsWith('apk modification:'),
    execute: () => {
      return 'Modifying APK files can be risky and may have legal implications. Please proceed with caution. I can provide guidance, but I am not responsible for any damage or legal issues that may arise.';
    },
  },
];

export default commands;

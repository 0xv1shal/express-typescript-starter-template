import expressApp from './app.ts';

async function main() {
  expressApp.listen(process.env.PORT ?? 3000, () => {
    console.log(`SERVER STARTED AT ${process.env.PORT ?? 3000}`);
  });
}

await main();

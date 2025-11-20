// Simple watcher that re-runs render.js when templates or assets change
import { spawn } from 'child_process'
import chokidar from 'chokidar'
import path from 'path'

const watchPaths = [path.resolve('src/templates'), path.resolve('src/assets')]

const runRender = () => {
  spawn('node', ['scripts/render.js'], { stdio: 'inherit' })
}

runRender()

const watcher = chokidar.watch(watchPaths, { ignoreInitial: true })
watcher.on('all', () => {
  runRender()
})

console.log('Watching templates and assets for changes...')

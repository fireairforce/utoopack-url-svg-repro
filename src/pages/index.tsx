import styles from './index.less';
import './font-face.css';

const moduleName = 'local font-face';

export default function IndexPage() {
  return <div className={styles.banner}>{moduleName}</div>;
}

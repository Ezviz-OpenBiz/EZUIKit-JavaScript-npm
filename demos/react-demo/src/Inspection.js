import React from "react";
import EZUIKit from "ezuikit-js";

class App extends React.Component {
    constructor(props) {
        super(props);
        this.player = null;
        this.playerRef = React.createRef();
        this.inspection = null;
        this.state = {
            deviceList: [
                {
                    width: 600,
                    height: 400,
                    accessToken: 'YOUR_ACCESS_TOKEN',
                    url: 'ezopen://open.ys7.com/C69625501/1.live',
                    template: 'pcLive'
                },
                {
                    width: 600,
                    height: 400,
                    accessToken: 'YOUR_ACCESS_TOKEN',
                    url: 'ezopen://open.ys7.com/BC7799091/1.live',
                    template: 'pcLive'
                }
            ],
            accessToken: 'YOUR_ACCESS_TOKEN',
            staticPath: './ezuikit_static',
            domain: 'https://open.ys7.com',
        }
    }
    componentDidMount() {
        this.init();
    }

    init = () => {
        if (this.inspection) {
            this.inspection.destroy();
            this.inspection = null;
        }
        const list = this.state.deviceList.map((device) => ({
            ...device,
            accessToken: this.state.accessToken,
            staticPath: this.state.staticPath || undefined,
            env: { domain: this.state.domain || 'https://open.ys7.com' },
        }));
        this.inspection = new EZUIKit.EZUIKitInspectionUI(this.playerRef.current, { list, pageSize: 2 })
    };

    componentWillUnmount() {
        // 组件卸载时销毁巡检实例，避免内存泄漏
        if (this.inspection) {
            this.inspection.destroy();
            this.inspection = null;
        }
    }

    render() {
        return (
            <div className="demo">
                <h2>视频模式使用示例：</h2>
                <div>
                    <div id="player" ref={this.playerRef}></div>
                </div>
                <div>
                    {this.state.deviceList.map((device, index) => (
                        <label key={index}>
                            URL {index + 1}
                            <input
                                value={device.url}
                                onChange={(event) => {
                                    const deviceList = this.state.deviceList.slice();
                                    deviceList[index] = { ...deviceList[index], url: event.target.value };
                                    this.setState({ deviceList });
                                }}
                            />
                        </label>
                    ))}
                    <label>accessToken <input type="password" value={this.state.accessToken} onChange={(event) => this.setState({ accessToken: event.target.value })} /></label>
                    <label>staticPath <input value={this.state.staticPath} onChange={(event) => this.setState({ staticPath: event.target.value })} /></label>
                    <label>domain <input value={this.state.domain} onChange={(event) => this.setState({ domain: event.target.value })} /></label>
                    <button onClick={this.init}>init</button>
                </div>
            </div>
        );
    }
}

export default App;

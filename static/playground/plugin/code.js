/**
 *
 * (c) Copyright Ascensio System SIA 2020
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 */

(function(window, undefined){
    
    window.Asc.plugin.init = function() {
        window.Asc.plugin.onUpdateOptions = async function() {
            let codeValue = window.Asc.plugin.info.options.codeExecute;
            if (codeValue) {
                eval(codeValue);
            }
        };
    };

    // A snippet's windows belong to this plugin. Without this handler, the x button
    // of such a window closes the whole plugin, and Run stops working until reload.
    window.Asc.plugin.button = function(id, windowId) {
        if (windowId) {
            window.Asc.plugin.executeMethod("CloseWindow", [windowId]);
        }
    };

})(window, undefined);
